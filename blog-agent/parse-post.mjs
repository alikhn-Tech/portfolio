// Parses a post written in simple Markdown with YAML-like frontmatter
// into metadata plus Sanity Portable Text blocks.
// Supported: ## / ### headings, paragraphs, "- " bullets, "1. " numbers,
// **bold**, *italic*, `code` and [text](url) links.
import { randomUUID } from "node:crypto";

const key = () => randomUUID().replace(/-/g, "").slice(0, 12);

export function parsePost(source) {
  const match = source.replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) throw new Error("Post is missing its --- frontmatter --- block");
  const meta = {};
  for (const line of match[1].split("\n")) {
    const m = line.match(/^(\w+):\s*(.*)$/);
    if (m) meta[m[1]] = m[2].replace(/^"(.*)"$/, "$1").trim();
  }
  return { meta, body: toBlocks(match[2]) };
}

function spans(text) {
  const children = [];
  const markDefs = [];
  const re = /(\*\*([^*]+)\*\*|\*([^*]+)\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\))/g;
  let last = 0, m;
  const push = (t, marks = []) => t && children.push({ _type: "span", _key: key(), text: t, marks });
  while ((m = re.exec(text))) {
    push(text.slice(last, m.index));
    if (m[2]) push(m[2], ["strong"]);
    else if (m[3]) push(m[3], ["em"]);
    else if (m[4]) push(m[4], ["code"]);
    else {
      const k = key();
      markDefs.push({ _type: "link", _key: k, href: m[6] });
      push(m[5], [k]);
    }
    last = m.index + m[0].length;
  }
  push(text.slice(last));
  if (!children.length) push(" ");
  return { children, markDefs };
}

function block(text, style = "normal", list) {
  const b = { _type: "block", _key: key(), style, ...spans(text) };
  if (list) Object.assign(b, { listItem: list, level: 1 });
  return b;
}

function toBlocks(md) {
  const blocks = [];
  let para = [];
  const flush = () => {
    if (para.length) blocks.push(block(para.join(" ")));
    para = [];
  };
  for (const raw of md.split("\n")) {
    const line = raw.trim();
    let m;
    if (!line) flush();
    else if ((m = line.match(/^(#{2,4})\s+(.*)$/))) { flush(); blocks.push(block(m[2], `h${m[1].length}`)); }
    else if ((m = line.match(/^[-*]\s+(.*)$/))) { flush(); blocks.push(block(m[1], "normal", "bullet")); }
    else if ((m = line.match(/^\d+\.\s+(.*)$/))) { flush(); blocks.push(block(m[1], "normal", "number")); }
    else para.push(line);
  }
  flush();
  return blocks;
}
