import type { PortableTextBlock } from "@portabletext/types";
import { sanityClient, type SanityImage } from "./sanity";

export interface PostSummary {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  publishedAt: string;
  /** Sanity's document update timestamp — used as `dateModified`. */
  _updatedAt: string;
  coverImage?: SanityImage | null;
}

export interface PostDetail extends PostSummary {
  body: PortableTextBlock[];
}

/** Fields shared by the listing and the article page. */
const POST_FIELDS = `
  _id,
  _updatedAt,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  coverImage { asset, alt }
`;

/** CMS titles can carry stray spaces; they would leak into <title> and schema. */
function cleanTitle(title: string) {
  return (title ?? "").replace(/\s+/g, " ").trim();
}

/** Posts are fetched at request time and refreshed through route-level ISR. */
export async function getPosts(): Promise<PostSummary[]> {
  if (!sanityClient) {
    return [];
  }

  try {
    const posts = await sanityClient.fetch<PostSummary[]>(
      // `perspective: "published"` already hides drafts from the API; the
      // `_id` filter is defence in depth for tokens that can read drafts.
      `*[
        _type == "post"
        && !(_id in path("drafts.**"))
        && defined(slug.current)
        && defined(publishedAt)
        && publishedAt <= now()
      ] | order(publishedAt desc) { ${POST_FIELDS} }`,
    );

    return posts
      .filter((post) => Boolean(post.slug?.trim()))
      .map((post) => ({ ...post, title: cleanTitle(post.title) }));
  } catch (error) {
    // A Sanity outage should not break the build; log and ship without posts.
    console.warn("[blog] Could not reach Sanity, building without posts.", error);
    return [];
  }
}

export async function getPost(slug: string): Promise<PostDetail | null> {
  if (!sanityClient) {
    return null;
  }

  try {
    const post = await sanityClient.fetch<PostDetail | null>(
      // Posts with a future publishedAt are scheduled: hidden until that time.
      `*[_type == "post" && slug.current == $slug && publishedAt <= now()][0] { ${POST_FIELDS}, body }`,
      { slug },
    );
    return post ? { ...post, title: cleanTitle(post.title) } : null;
  } catch (error) {
    console.warn(`[blog] Could not load post "${slug}".`, error);
    return null;
  }
}

export async function getPostSlugs(): Promise<string[]> {
  const posts = await getPosts();
  return posts.map((post) => post.slug);
}

/** Deterministic date formatting so builds don't vary by machine timezone. */
export function formatPostDate(iso: string) {
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(iso));
}
