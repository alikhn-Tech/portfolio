// One-off (2026-12-13): back up the 7 original posts to JSON, then delete them.
// BACKUP_FILE=<abs json> npx sanity exec scripts/backup-delete-old-posts.mjs --with-user-token
import { writeFileSync } from "node:fs";
import { getCliClient } from "sanity/cli";

const client = getCliClient({ apiVersion: "2024-01-01" });
const ids = [
  "08ee7a3a-a1f0-4fdf-8674-28e3f3d3f8d9",
  "08fd6e81-c3c2-4825-9389-bb7ba09a8c8b",
  "0b6a6d46-01ac-4efa-a665-f9545850e944",
  "0ff7c17b-2bc6-4a68-812d-a58b347d5529",
  "274c0f82-a237-4cf6-8b49-b24ee68221d3",
  "6c0d1e9a-2300-4f90-b377-18967e5b7e02",
  "b6b8ab14-e69b-4eb8-a272-468eec514f5f",
];
const all = [...ids, ...ids.map((id) => `drafts.${id}`)];
const docs = await client.fetch(`*[_id in $all]`, { all });
writeFileSync(process.env.BACKUP_FILE, JSON.stringify(docs, null, 2));
console.log(`backed up ${docs.length} documents`);
if (docs.filter((d) => !d._id.startsWith("drafts.")).length !== ids.length) {
  console.error("backup incomplete, not deleting");
  process.exit(1);
}
const tx = client.transaction();
docs.forEach((d) => tx.delete(d._id));
await tx.commit();
console.log("deleted", docs.map((d) => d._id).join(", "));
