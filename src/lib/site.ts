
/**
 * Single source of truth for personal details, links and deployment settings.
 * Edit this file — not the components — to update the site.
 */

const trimTrailingSlash = (value: string) => value.replace(/\/+$/, "");

/**
 * Set NEXT_PUBLIC_BASE_PATH when the site is served from a sub-path.
 * Empty for Vercel or a custom domain.
 */
export const BASE_PATH = trimTrailingSlash(
  process.env.NEXT_PUBLIC_BASE_PATH ?? "",
);

/** Prefix a file that lives in public/ with the configured base path. */
export function asset(path: string) {
  return `${BASE_PATH}/${path.replace(/^\/+/, "")}`;
}

/**
 * Canonical origin used for metadata, sitemap and structured data.
 *
 * Vercel remains the hosting provider.
 * The custom domain is the default canonical website address.
 *
 * NEXT_PUBLIC_SITE_URL can explicitly override this value,
 * but should be set to https://www.alikhn.com in Vercel.
 */
export const SITE_URL = trimTrailingSlash(
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.alikhn.com",
);

export const SITE = {
  name: "Ali Khan",
  role: "Software Developer",
  /** Full professional headline, matching Upwork, LinkedIn and GitHub. */
  specialty: "SEO & AI Automation Specialist",
  headline: "Software Developer | SEO & AI Automation Specialist",
  company: "Webistic Marketing Solutions",
  companyUrl: "https://www.webistic.co/",
 email: "contact@alikhn.com",
  phoneDisplay: "+92 321 5720722",
  whatsappUrl: "https://wa.me/923215720722",
  linkedinUrl: "https://www.linkedin.com/in/alikhan-tech",
  githubUrl: "https://github.com/alikhn-Tech",

  /** File inside public/ used for the hero portrait. */
  photo: "ali-khan.jpg",

  /** File inside public/ offered by the Download Resume button. */
  resume: "Ali_Khan_Resume.pdf",

  /** Filename the browser saves the resume as. */
  resumeFilename: "Ali_Khan_Resume.pdf",

  description:
    "Ali Khan: Software Developer and SEO & AI Automation Specialist. Websites, AI automation and Google Ads for small businesses in the UK, US and Canada.",

  keywords: [
    "Ali Khan",
    "Software Developer",
    "SEO & AI Automation Specialist",
    "Webistic Marketing Solutions",
    "web development",
    "Next.js developer",
    "AI automation",
    "n8n",
    "WhatsApp automation",
    "Google Ads",
    "portfolio",
  ],
} as const;
