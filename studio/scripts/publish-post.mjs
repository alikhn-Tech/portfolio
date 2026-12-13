// Publishes one blog post (Markdown + cover PNG) to Sanity, using the
// logged-in Sanity CLI user. Run from the studio folder:
//   POST_FILE=<abs .md> COVER_FILE=<abs .png> npx sanity exec scripts/publish-post.mjs --with-user-token
// Set DRY_RUN=1 to validate without writing.
import { readFileSync, createReadStream } from "node:fs";
import { basename } from "node:path";
import { getCliClient } from "sanity/cli";
import { parsePost } from "../../blog-agent/parse-post.mjs";

const client = getCliClient({ apiVersion: "2024-01-01" });
const { POST_FILE, COVER_FILE, DRY_RUN } = process.env;
const { meta, body } = parsePost(readFileSync(POST_FILE, "utf8"));

const problems = [];
if (!meta.title || meta.title.length > 120) problems.push("title missing or over 120 chars");
if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(meta.slug ?? "") || meta.slug.length > 96) problems.push("bad slug");
if (!meta.excerpt || meta.excerpt.length > 200 || meta.excerpt.length < 110) problems.push(`excerpt must be 110-200 chars (is ${meta.excerpt?.length})`);
if (!meta.coverAlt) problems.push("coverAlt missing");
if (body.length < 20) problems.push("body too short");
const existing = await client.fetch(`count(*[_type=="post" && slug.current==$s])`, { s: meta.slug });
if (existing) problems.push(`slug "${meta.slug}" already exists`);
if (problems.length) {
  console.error("NOT PUBLISHED:", problems.join("; "));
  process.exit(1);
}
if (DRY_RUN) {
  console.log("DRY RUN OK", meta.title, `${body.length} blocks`);
  process.exit(0);
}

const asset = await client.assets.upload("image", createReadStream(COVER_FILE), {
  filename: `${meta.slug}${basename(COVER_FILE).match(/\.\w+$/)?.[0] ?? ".png"}`,
});

const doc = await client.create({
  _type: "post",
  title: meta.title,
  slug: { _type: "slug", current: meta.slug },
  excerpt: meta.excerpt,
  publishedAt: new Date().toISOString(),
  coverImage: {
    _type: "image",
    asset: { _type: "reference", _ref: asset._id },
    alt: meta.coverAlt,
  },
  body,
});
console.log("PUBLISHED", doc._id, `https://www.alikhn.com/blog/${meta.slug}`);
