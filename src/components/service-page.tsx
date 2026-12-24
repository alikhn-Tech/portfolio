import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { buttonClassName, Typography } from "./ui";
import {
  absoluteUrl,
  breadcrumbList,
  DEFAULT_OG_IMAGE,
  INDEXABLE_ROBOTS,
  PERSON_ID,
  serializeJsonLd,
  WEBSITE_ID,
} from "@/lib/seo";
import { asset, BASE_PATH, SITE } from "@/lib/site";
import { FAQS as SHARED_FAQS } from "@/app/faq";
import { DemoChat, type DemoScenario } from "./demo-chat";
import { DemoCall } from "./demo-call";
import { DemoBooking, type BookingScenario } from "./demo-booking";
import { ServiceComparison } from "./service-comparison";

export interface ServiceSection {
  heading: string;
  /** Short paragraphs shown above the list. */
  paragraphs?: string[];
  /** Optional bullet list. */
  items?: string[];
  /** `cards`: icon card grid. `steps`: numbered steps. Default: text. */
  layout?: "cards" | "steps" | "text";
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

/** Human in the loop: what is automatic, what a person does, and the switch. */
export interface ServiceHandoff {
  heading: string;
  intro: string;
  auto: { title: string; items: string[] };
  person: { title: string; items: string[] };
  /** How the switch to a person happens. */
  switchText: string;
}

export interface ServiceLink {
  label: string;
  href: string;
}

export interface ServicePageContent {
  /** Route path, e.g. `/services/whatsapp-chatbot`. */
  path: string;
  /** `<title>` (the layout adds " | Ali Khan"). */
  metaTitle: string;
  metaDescription: string;
  /** Short label for the breadcrumb and the schema `serviceType`. */
  name: string;
  eyebrow: string;
  h1: string;
  intro: string;
  /** Main hero button text. */
  ctaLabel?: string;
  /** Three short trust points shown under the hero buttons. */
  highlights: string[];
  sections: ServiceSection[];
  handoff: ServiceHandoff;
  faqs: ServiceFaq[];
  related: ServiceLink[];
  /** Interactive scripted demo and an optional walkthrough video. */
  demo?: {
    heading: string;
    text: string;
    scenario: DemoScenario | BookingScenario;
    /** Files in public/, e.g. `demos/whatsapp-chatbot-demo.mp4`. */
    video?: { src: string; poster: string; caption: string };
  };
}

export function serviceMetadata(page: ServicePageContent): Metadata {
  const url = absoluteUrl(page.path);
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: { canonical: url },
    robots: INDEXABLE_ROBOTS,
    openGraph: {
      type: "website",
      url,
      siteName: SITE.name,
      title: `${page.metaTitle} | ${SITE.name}`,
      description: page.metaDescription,
      images: [{ ...DEFAULT_OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.metaTitle} | ${SITE.name}`,
      description: page.metaDescription,
      images: [DEFAULT_OG_IMAGE.url],
    },
  };
}

/** Check mark used in feature cards and hero highlights. */
function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className={className}>
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/** One colour per service, so the four pages are easy to tell apart. */
const ACCENTS = {
  whatsapp: {
    accentText: "text-[#25D366]",
    accentBg: "bg-[#25D366]/15 text-[#128C7E]",
    glow: "bg-[#25D366]/20",
  },
  booking: {
    accentText: "text-amber-400",
    accentBg: "bg-amber-100 text-amber-800",
    glow: "bg-amber-500/20",
  },
  website: {
    accentText: "text-sky-400",
    accentBg: "bg-sky-100 text-sky-700",
    glow: "bg-sky-500/20",
  },
  call: {
    accentText: "text-indigo-300",
    accentBg: "bg-indigo-100 text-indigo-700",
    glow: "bg-indigo-500/25",
  },
} as const;

/** "Understand: we go through…" → ["Understand", "we go through…"]. */
function splitStep(text: string) {
  const at = text.indexOf(":");
  return at > 0 && at < 20
    ? [text.slice(0, at), text.slice(at + 1).trim()]
    : ["", text];
}

/**
 * A service landing page. Content is passed in as data so each page is a short
 * file and the layout, schema and calls to action stay the same.
 */
export function ServicePage({ page }: { page: ServicePageContent }) {
  const url = absoluteUrl(page.path);
  const scenario = page.demo?.scenario;
  const { accentText, accentBg, glow } = ACCENTS[scenario?.theme ?? "website"];

  const breadcrumbs = breadcrumbList([
    { name: "Home", path: "/" },
    { name: page.name, path: page.path },
  ]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    url,
    name: page.h1,
    serviceType: page.name,
    description: page.metaDescription,
    provider: { "@id": PERSON_ID },
    isPartOf: { "@id": WEBSITE_ID },
  };

  // Pricing, time zone and ownership answers are the same on every service page.
  const faqs = [...page.faqs, ...SHARED_FAQS.slice(2, 5)];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  const video = page.demo?.video;
  const videoSchema = video
    ? {
        "@context": "https://schema.org",
        "@type": "VideoObject",
        "@id": `${url}#demo-video`,
        name: `${page.metaTitle} - demo video`,
        description: video.caption,
        thumbnailUrl: absoluteUrl(`/${video.poster}`),
        contentUrl: absoluteUrl(`/${video.src}`),
        uploadDate: "2026-12-16",
        isFamilyFriendly: true,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      }
    : null;

  const cards = page.sections.filter((section) => section.layout === "cards");
  const steps = page.sections.find((section) => section.layout === "steps");
  const text = page.sections.filter(
    (section) => !section.layout || section.layout === "text",
  );

  return (
    <>
      <Navbar />
      <main id="main">
        {/* Hero: pitch on the left, the live demo on the right. */}
        <section className="px-4 pt-4 sm:px-8">
          <div className="container relative mx-auto overflow-hidden rounded-3xl bg-gray-950 px-6 py-12 text-white sm:px-10 lg:py-16">
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full blur-3xl ${glow}`}
            />
            <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
              <div>
                <nav aria-label="Breadcrumb" className="mb-6 text-sm text-gray-400">
                  <ol className="flex flex-wrap items-center gap-2">
                    <li>
                      <Link href="/" className="underline-offset-4 hover:text-white hover:underline">
                        Home
                      </Link>
                    </li>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page" className="text-gray-200">
                      {page.name}
                    </li>
                  </ol>
                </nav>
                <p className={`mb-3 text-sm font-bold uppercase tracking-widest ${accentText}`}>
                  {page.eyebrow}
                </p>
                <h1 className="mb-6 text-4xl font-semibold leading-tight sm:text-5xl">
                  {page.h1}
                </h1>
                <p className="mb-8 text-lg leading-relaxed text-gray-300">{page.intro}</p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`${BASE_PATH}/#contact`}
                    className={buttonClassName({ color: "white", size: "lg" })}
                  >
                    {page.ctaLabel ?? "Get a chatbot like this"}
                  </a>
                  <a
                    href={SITE.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClassName({ variant: "outlined", color: "white", size: "lg" })}
                  >
                    Chat on WhatsApp
                  </a>
                </div>
                <ul className="mt-8 grid gap-3 text-sm text-gray-300 sm:grid-cols-3">
                  {page.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${accentText}`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {page.demo && scenario ? (
                <div id="demo" className="scroll-mt-28">
                  <p className="mb-3 flex items-center justify-center gap-2 text-sm font-medium text-gray-300">
                    <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
                    </span>
                    {page.demo.heading}
                  </p>
                  {scenario.theme === "booking" ? (
                    <DemoBooking scenario={scenario} />
                  ) : scenario.theme === "call" ? (
                    <DemoCall scenario={scenario} />
                  ) : (
                    <DemoChat scenario={scenario} />
                  )}
                  <p className="mx-auto mt-3 max-w-md text-center text-xs text-gray-400">
                    {page.demo.text}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </section>

        {/* What it does: card grid. */}
        {cards.map((section) => (
          <section key={section.heading} className="px-8 py-20">
            <div className="container mx-auto max-w-6xl">
              <Typography as="h2" variant="h2" color="blue-gray" className="mb-4 max-w-2xl text-3xl sm:text-4xl">
                {section.heading}
              </Typography>
              {section.paragraphs?.map((p) => (
                <Typography key={p} className="mb-4 max-w-2xl font-normal !text-gray-600">
                  {p}
                </Typography>
              ))}
              <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {section.items?.map((item) => (
                  <li
                    key={item}
                    className="service-card rounded-2xl border border-gray-200 bg-white p-6 transition-shadow hover:shadow-lg"
                  >
                    <span className={`mb-4 flex h-9 w-9 items-center justify-center rounded-full ${accentBg}`}>
                      <Check className="h-5 w-5" />
                    </span>
                    <p className="leading-relaxed text-gray-700">{item}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}

        {/* Demo video and the project steps side by side. */}
        {page.demo?.video || steps ? (
          <section className="bg-gray-50 px-8 py-20">
            <div className="container mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
              {page.demo?.video ? (
                <figure className="mx-auto w-full max-w-sm">
                  <video
                    controls
                    playsInline
                    preload="none"
                    poster={asset(page.demo.video.poster)}
                    className="w-full rounded-2xl border border-gray-200 bg-white shadow-xl"
                  >
                    <source src={asset(page.demo.video.src)} type="video/mp4" />
                  </video>
                  <figcaption className="mt-3 text-center text-sm text-gray-500">
                    {page.demo.video.caption}
                  </figcaption>
                </figure>
              ) : null}
              {steps ? (
                <div>
                  <Typography as="h2" variant="h2" color="blue-gray" className="mb-8 text-3xl sm:text-4xl">
                    {steps.heading}
                  </Typography>
                  <ol className="flex flex-col gap-6">
                    {steps.items?.map((item, index) => {
                      const [title, detail] = splitStep(item);
                      return (
                        <li key={item} className="flex gap-4">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-900 text-sm font-semibold text-white">
                            {index + 1}
                          </span>
                          <div>
                            {title ? (
                              <p className="font-semibold text-gray-900">{title}</p>
                            ) : null}
                            <p className="text-gray-600">{detail}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ) : null}
            </div>
          </section>
        ) : null}

        {/* Human in the loop: the automatic part and the person's part. */}
        <section id="handoff" className="scroll-mt-24 px-8 pt-20">
          <div className="container mx-auto max-w-6xl">
            <Typography as="h2" variant="h2" color="blue-gray" className="mb-4 max-w-2xl text-3xl sm:text-4xl">
              {page.handoff.heading}
            </Typography>
            <Typography className="mb-10 max-w-2xl font-normal !text-gray-600">
              {page.handoff.intro}
            </Typography>
            <div className="grid gap-5 md:grid-cols-2">
              {[page.handoff.auto, page.handoff.person].map((side, index) => (
                <div
                  key={side.title}
                  className={`rounded-2xl p-6 sm:p-8 ${
                    index === 0
                      ? "border border-gray-200 bg-white text-gray-700"
                      : "bg-gray-900 text-gray-100"
                  }`}
                >
                  <h3 className={`mb-4 text-xl font-semibold ${index === 0 ? "text-gray-900" : "text-white"}`}>
                    {side.title}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {side.items.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check className="mt-1 h-4 w-4 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-3xl leading-relaxed text-gray-700">
              <strong className="text-gray-900">How the switch happens:</strong>{" "}
              {page.handoff.switchText}
            </p>
          </div>
        </section>

        {/* Longer explanations: heading left, text right. */}
        <section className="px-8 py-20">
          <div className="container mx-auto flex max-w-6xl flex-col gap-16">
            {text.map((section) => (
              <div key={section.heading} className="grid gap-6 lg:grid-cols-[1fr_1.6fr]">
                <Typography as="h2" variant="h3" color="blue-gray" className="text-2xl sm:text-3xl">
                  {section.heading}
                </Typography>
                <div>
                  {section.paragraphs?.map((p) => (
                    <Typography key={p} className="mb-4 font-normal leading-relaxed !text-gray-700">
                      {p}
                    </Typography>
                  ))}
                  {section.items ? (
                    <ul className="flex flex-col gap-3">
                      {section.items.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-gray-700">
                          <Check className="mt-1 h-4 w-4 shrink-0 text-gray-900" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </section>

        <ServiceComparison current={page.path} />

        {/* FAQ as accordions. */}
        <section className="px-8 py-20">
          <div className="container mx-auto max-w-3xl">
            <Typography as="h2" variant="h2" color="blue-gray" className="mb-8 text-center text-3xl sm:text-4xl">
              Frequently asked questions
            </Typography>
            <div className="divide-y divide-gray-200 rounded-2xl border border-gray-200">
              {faqs.map((faq) => (
                <details key={faq.question} className="group px-6 py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-base">{faq.question}</h3>
                    <span
                      aria-hidden="true"
                      className="text-xl leading-none text-gray-400 transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-gray-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Closing call to action. */}
        <section className="px-4 pb-10 sm:px-8">
          <div className="container mx-auto rounded-3xl bg-gray-950 px-6 py-14 text-center text-white sm:px-10">
            <h2 className="mb-4 text-3xl font-semibold">Book a free 20-minute audit</h2>
            <p className="mx-auto mb-8 max-w-xl text-gray-300">
              Tell me what your business does and which questions or tasks take
              up your time. We will book a free 20-minute call, and I will give
              you an honest view of what can be automated and what it would
              involve. No obligation.
            </p>
            <div className="flex justify-center">
              <a
                href={`${BASE_PATH}/#contact`}
                className={buttonClassName({
                  color: "white",
                  size: "lg",
                  className: "w-full max-w-xs py-5 text-base sm:w-auto sm:px-16",
                })}
              >
                Book the free audit
              </a>
            </div>
            <nav aria-label="Related pages" className="mt-10 border-t border-white/10 pt-6">
              <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-400">
                {page.related.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="underline-offset-4 hover:text-white hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
      {videoSchema ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(videoSchema) }}
        />
      ) : null}
    </>
  );
}

export default ServicePage;
