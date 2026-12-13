// Updates an existing published post from its Markdown file (matched by slug):
// title, excerpt, cover alt text and body. The cover image itself is kept unless
// COVER_FILE is given. publishedAt is never changed.
//   POST_FILE=<abs .md> [COVER_FILE=<abs .png>] npx sanity exec scripts/update-post.mjs --with-user-token
import { readFileSync, createReadStream } from "node:fs";
import { getCliClient } from "sanity/cli";
import { parsePost } from "../../blog-agent/parse-post.mjs";

const client = getCliClient({ apiVersion: "2024-01-01" });
const { meta, body } = parsePost(readFileSync(process.env.POST_FILE, "utf8"));
const doc = await client.fetch(`*[_type=="post" && slug.current==$s && !(_id in path("drafts.**"))][0]{_id, coverImage}`, { s: meta.slug });
if (!doc) {
  console.error("No published post with slug", meta.slug);
  process.exit(1);
}
if (meta.excerpt && meta.excerpt.length > 200) {
  console.error("excerpt over 200 chars");
  process.exit(1);
}
const set = { title: meta.title, excerpt: meta.excerpt, body };
if (process.env.COVER_FILE) {
  const asset = await client.assets.upload("image", createReadStream(process.env.COVER_FILE), { filename: `${meta.slug}.png` });
  set.coverImage = { _type: "image", asset: { _type: "reference", _ref: asset._id }, alt: meta.coverAlt };
} else if (meta.coverAlt) {
  set["coverImage.alt"] = meta.coverAlt;
}
await client.patch(doc._id).set(set).commit();
console.log("UPDATED", doc._id, `https://www.alikhn.com/blog/${meta.slug}`);
