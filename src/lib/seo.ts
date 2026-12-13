import { BASE_PATH, SITE, SITE_URL } from "./site";

/**
 * Absolute URL for a public path, respecting the configured base path.
 * Next metadata serializes the homepage canonical without a trailing slash,
 * matching the root URL emitted by the sitemap.
 */
export function absoluteUrl(pathname = "/") {
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;
  return `${SITE_URL}${BASE_PATH}${clean}`;
}

/**
 * Robots directives for real, indexable pages. Declared per page (not in the
 * root layout) so 404 responses only carry the `noindex` tag Next.js adds;
 * a layout-level value was inherited by the 404 page as a second, conflicting
 * robots tag.
 */
export const INDEXABLE_ROBOTS = {
  index: true,
  follow: true,
  googleBot: { index: true, follow: true, "max-image-preview": "large" },
} as const;

/** Site-wide fallback social image (1200×630, in `public/`). */
export const DEFAULT_OG_IMAGE = {
  url: `${BASE_PATH}/og-image.png`,
  width: 1200,
  height: 630,
  alt: `${SITE.name} — ${SITE.role}`,
} as const;

/** Stable node identifiers so pages can cross-reference one entity graph. */
export const PERSON_ID = `${SITE_URL}${BASE_PATH}/#person`;
export const WEBSITE_ID = `${SITE_URL}${BASE_PATH}/#website`;
/** The company lives on its own domain, so its node is keyed there. */
export const ORGANIZATION_ID = `${SITE.companyUrl.replace(/\/+$/, "")}/#organization`;

/**
 * Author/publisher reference with the name and URL inline. Google's article
 * guidelines ask for `author.name` and `author.url`; the `@id` still ties it
 * to the full Person node in the site graph.
 */
export const authorRef = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.name,
  url: `${SITE_URL}${BASE_PATH}/`,
} as const;

export const personNode = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE.name,
  jobTitle: SITE.role,
  description: SITE.description,
  url: absoluteUrl("/"),
  email: `mailto:${SITE.email}`,
  image: `${SITE_URL}${BASE_PATH}/${SITE.photo}`,
  sameAs: [SITE.linkedinUrl, SITE.githubUrl],
  worksFor: { "@id": ORGANIZATION_ID },
  knowsAbout: [
    "Web development",
    "Next.js",
    "React",
    "AI automation",
    "AI calling agents",
    "WhatsApp automation",
    "Workflow automation",
    "n8n",
    "Google Ads",
  ],
};

export const websiteNode = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: absoluteUrl("/"),
  name: `${SITE.name} — ${SITE.role}`,
  description: SITE.description,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
  author: { "@id": PERSON_ID },
};

/** The company Ali co-founded and works for, linked back to him as founder. */
export const organizationNode = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: SITE.company,
  url: SITE.companyUrl,
  founder: { "@id": PERSON_ID },
  employee: { "@id": PERSON_ID },
};

/**
 * Serialize JSON-LD for inline injection. `<` is escaped so article titles can
 * never break out of the `<script>` element.
 */
export function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

/** Schema.org BreadcrumbList from ordered `[name, path]` pairs. */
export function breadcrumbList(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
