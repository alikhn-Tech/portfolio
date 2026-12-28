import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Navbar } from "@/components";
import { PostBody } from "@/components/post-body";
import { Typography } from "@/components/ui";
import { formatPostDate, getPost, getPostSlugs, getPosts } from "@/lib/blog";
import { ServicesCallout } from "@/components/services-callout";
import { extractFaqs, metaDescription } from "@/lib/post-seo";
import { imageUrlFor } from "@/lib/sanity";
import {
  absoluteUrl,
  authorRef,
  breadcrumbList,
  DEFAULT_OG_IMAGE,
  INDEXABLE_ROBOTS,
  serializeJsonLd,
  WEBSITE_ID,
} from "@/lib/seo";
import { SITE } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

/** Re-fetch from Sanity at most once a minute (ISR). */
export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await getPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

/** Excerpt, else a factual one-line fallback built from real post data. */
function postDescription(post: { title: string; excerpt?: string | null }) {
  const excerpt = post.excerpt?.trim();
  if (excerpt) {
    return excerpt;
  }
  return `${post.title} — an article by ${SITE.name}, ${SITE.role}.`;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    return {
      title: "Post not found",
    };
  }

  const description = metaDescription(postDescription(post));
  const url = absoluteUrl(`/blog/${post.slug}`);
  const cover = imageUrlFor(post.coverImage, { width: 1200, height: 630 });
  const image = cover
    ? { url: cover, width: 1200, height: 630, alt: post.coverImage?.alt ?? post.title }
    : { ...DEFAULT_OG_IMAGE };

  // Skip the " | Ali Khan" suffix when it would push the title past ~60 characters.
  const fullTitle = `${post.title} | ${SITE.name}`;
  return {
    title: fullTitle.length > 60 ? { absolute: post.title } : post.title,
    description,
    alternates: { canonical: url },
    robots: INDEXABLE_ROBOTS,
    openGraph: {
      type: "article",
      url,
      siteName: SITE.name,
      title: post.title,
      description,
      publishedTime: post.publishedAt,
      modifiedTime: post._updatedAt ?? post.publishedAt,
      authors: [SITE.name],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [image.url],
    },
  };
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    notFound();
  }

  // Link to the posts on the closest topic (shared title words), newest first
  // on a tie, so Google sees each topic as one connected group of pages.
  const STOP = new Set(["for", "the", "and", "with", "your", "a", "to", "in", "of", "how", "what", "small", "business", "businesses", "uk", "us", "usa", "canada", "canadian", "guide", "2026"]);
  const words = (title: string) =>
    new Set(title.toLowerCase().match(/[a-z0-9]+/g)?.filter((word) => !STOP.has(word)) ?? []);
  const own = words(post.title);
  const morePosts = (await getPosts())
    .filter((other) => other.slug && other.slug !== post.slug)
    .map((other, index) => ({
      other,
      index,
      score: [...words(other.title)].filter((word) => own.has(word)).length,
    }))
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, 3)
    .map(({ other }) => other);

  // One main page per topic (picked from Search Console queries). Every other
  // post on that topic links to it, using the words people search for.
  const MAIN_GUIDES = [
    { word: "whatsapp", slug: "whatsapp-automated-messages-small-business", label: "WhatsApp Business automated messages: the full guide" },
    { word: "chatbot", slug: "ai-chatbot-uk-gdpr-checklist", label: "GDPR chatbot checklist: privacy compliance for chatbots" },
    { word: "integration", slug: "api-integration-small-business-canada", label: "API integration for accounting and bookkeeping" },
  ];
  const mainGuides = MAIN_GUIDES.filter(
    (guide) => own.has(guide.word) && guide.slug !== post.slug,
  );

  const cover = imageUrlFor(post.coverImage, { width: 1600, height: 900 });
  const url = absoluteUrl(`/blog/${post.slug}`);
  const description = postDescription(post);
  const socialImage =
    imageUrlFor(post.coverImage, { width: 1200, height: 630 }) ??
    absoluteUrl("/og-image.png");

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description,
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    datePublished: post.publishedAt,
    dateModified: post._updatedAt ?? post.publishedAt,
    author: authorRef,
    publisher: authorRef,
    image: [socialImage],
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en",
  };

  const breadcrumbs = breadcrumbList([
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ]);

  const faqs = extractFaqs(post.body);
  const faqSchema = faqs.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      }
    : null;

  return (
    <>
      <Navbar />
      <main id="main">
        <article className="px-8 pb-24 pt-16">
          <div className="container mx-auto max-w-3xl">
            <Link
              href="/blog"
              className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
            >
              &larr; Back to blog
            </Link>

            <Typography
              variant="h1"
              color="blue-gray"
              className="mt-6 text-4xl !leading-tight lg:text-5xl"
            >
              {post.title}
            </Typography>

            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-gray-500">
              By{" "}
              <Link
                href="/"
                rel="author"
                className="text-gray-900 underline-offset-4 hover:underline"
              >
                {SITE.name}
              </Link>
              <span aria-hidden="true"> · </span>
              <time dateTime={post.publishedAt}>
                {formatPostDate(post.publishedAt)}
              </time>
            </p>

            {cover ? (
              <Image
                src={cover}
                alt={post.coverImage?.alt ?? ""}
                width={1600}
                height={900}
                sizes="(min-width: 832px) 768px, 85vw"
                priority
                className="mt-10 h-auto w-full rounded-xl"
              />
            ) : null}

            <div className="prose prose-gray mt-10 max-w-none prose-headings:font-semibold prose-headings:text-slate-900 prose-p:text-gray-600 prose-li:text-gray-600 prose-strong:text-gray-900">
              <PostBody value={post.body} title={post.title} />
            </div>

            <ServicesCallout className="mt-16" />

            <nav aria-label="More posts" className="mt-12 border-t border-gray-200 pt-8">
              {mainGuides.map((guide) => (
                <p key={guide.slug} className="mb-4 text-gray-600">
                  Main guide on this topic:{" "}
                  <Link
                    href={`/blog/${guide.slug}`}
                    className="font-medium text-gray-900 underline underline-offset-4"
                  >
                    {guide.label}
                  </Link>
                </p>
              ))}
              {morePosts.length > 0 ? (
                <>
                  <Typography as="h2" variant="h5" color="blue-gray" className="mb-4">
                    More posts
                  </Typography>
                  <ul className="mb-6 flex flex-col gap-3">
                    {morePosts.map((other) => (
                      <li key={other._id}>
                        <Link
                          href={`/blog/${other.slug}`}
                          className="font-medium text-gray-900 underline-offset-4 hover:underline"
                        >
                          {other.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : null}
              <Link
                href="/blog"
                className="text-sm font-medium text-gray-900 underline underline-offset-4"
              >
                All posts
              </Link>
            </nav>
          </div>
        </article>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }}
      />
      {faqSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
        />
      ) : null}
    </>
  );
}
