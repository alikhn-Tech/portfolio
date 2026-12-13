// Renders an original 1600x900 cover image for a blog post.
// Usage: node blog-agent/render-cover.mjs <post.md> <out.png>
// Reads coverTitle, coverKicker, coverHue (0-360) and coverMotif
// (chat | workflow | code | search | ads | speed) from the post's frontmatter.
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { parsePost } from "./parse-post.mjs";

const require = createRequire(import.meta.url);
const sharp = require("../node_modules/sharp");

const [, , postFile, outFile] = process.argv;
const { meta } = parsePost(readFileSync(postFile, "utf8"));

const W = 1600, H = 900;
const hue = Number(meta.coverHue ?? 200);
const accent = `hsl(${hue} 80% 55%)`;
const accent2 = `hsl(${(hue + 50) % 360} 85% 62%)`;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Seeded random so each post gets a different but repeatable layout.
let seed = [...(meta.slug ?? "x")].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);

function wrap(text, max) {
  const words = String(text).split(/\s+/), lines = [];
  let line = "";
  for (const w of words) {
    if ((line + " " + w).trim().length > max) { lines.push(line.trim()); line = w; }
    else line += " " + w;
  }
  if (line.trim()) lines.push(line.trim());
  return lines;
}

const titleLines = wrap(meta.coverTitle ?? meta.title, 17).slice(0, 4);
const fontSize = titleLines.length > 3 ? 64 : 74;

// Background network of nodes on the right half.
let net = "";
const nodes = Array.from({ length: 16 }, () => [1000 + rnd() * 540, 90 + rnd() * 720]);
nodes.forEach(([x, y], i) => {
  const [x2, y2] = nodes[(i + 3) % nodes.length];
  net += `<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${accent}" stroke-opacity="0.18" stroke-width="2"/>`;
});
nodes.forEach(([x, y]) => {
  net += `<circle cx="${x}" cy="${y}" r="${4 + rnd() * 6}" fill="${accent2}" fill-opacity="0.55"/>`;
});

const card = (x, y, w, h, extra = "") =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="#ffffff" fill-opacity="0.06" stroke="#ffffff" stroke-opacity="0.16" stroke-width="2" ${extra}/>`;

const motifs = {
  chat: () => `
    <g>
      <path d="M1000 210 h300 a28 28 0 0 1 28 28 v84 a28 28 0 0 1 -28 28 h-240 l-44 34 v-34 h-16 a28 28 0 0 1 -28 -28 v-84 a28 28 0 0 1 28 -28z" fill="#ffffff" fill-opacity="0.09" stroke="#ffffff" stroke-opacity="0.2" stroke-width="2"/>
      <rect x="1010" y="245" width="220" height="16" rx="8" fill="#fff" fill-opacity="0.55"/>
      <rect x="1010" y="280" width="160" height="16" rx="8" fill="#fff" fill-opacity="0.35"/>
      <path d="M1140 420 h290 a28 28 0 0 1 28 28 v84 a28 28 0 0 1 -28 28 h-16 v34 l-44 -34 h-230 a28 28 0 0 1 -28 -28 v-84 a28 28 0 0 1 28 -28z" fill="${accent}" fill-opacity="0.85"/>
      <rect x="1160" y="455" width="230" height="16" rx="8" fill="#06281d" fill-opacity="0.6"/>
      <rect x="1160" y="490" width="170" height="16" rx="8" fill="#06281d" fill-opacity="0.45"/>
      <rect x="1000" y="650" width="120" height="120" rx="28" fill="${accent2}" fill-opacity="0.9"/>
      <text x="1060" y="728" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="52" fill="#0b1020">AI</text>
      <path d="M1120 710 C 1200 710, 1220 610, 1300 600" stroke="${accent2}" stroke-width="5" fill="none" stroke-dasharray="12 10"/>
    </g>`,
  workflow: () => {
    let g = "";
    const xs = [960, 1160, 1360];
    xs.forEach((x, i) => {
      g += card(x, 330 + (i % 2) * 80, 160, 110);
      g += `<circle cx="${x + 40}" cy="${385 + (i % 2) * 80}" r="18" fill="${i === 1 ? accent2 : accent}"/>`;
      g += `<rect x="${x + 70}" y="${375 + (i % 2) * 80}" width="70" height="14" rx="7" fill="#fff" fill-opacity="0.5"/>`;
      if (i < 2) g += `<path d="M${x + 160} ${385 + (i % 2) * 80} L${x + 200} ${385 + ((i + 1) % 2) * 80}" stroke="${accent}" stroke-width="5"/>`;
    });
    return g;
  },
  code: () => `
    ${card(960, 200, 520, 380)}
    <circle cx="1000" cy="235" r="9" fill="#ff6b6b"/><circle cx="1030" cy="235" r="9" fill="#ffd166"/><circle cx="1060" cy="235" r="9" fill="${accent}"/>
    ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<rect x="${1000 + (i % 3) * 30}" y="${285 + i * 38}" width="${120 + rnd() * 240}" height="16" rx="8" fill="${i % 2 ? accent : "#fff"}" fill-opacity="${i % 2 ? 0.8 : 0.4}"/>`).join("")}`,
  search: () => `
    ${card(960, 230, 520, 90)}
    <circle cx="1010" cy="275" r="20" fill="none" stroke="${accent}" stroke-width="6"/><line x1="1024" y1="289" x2="1042" y2="307" stroke="${accent}" stroke-width="6"/>
    <rect x="1060" y="266" width="300" height="18" rx="9" fill="#fff" fill-opacity="0.45"/>
    ${[0, 1, 2].map((i) => `${card(960, 360 + i * 120, 520, 96)}<rect x="990" y="${385 + i * 120}" width="${260 - i * 40}" height="16" rx="8" fill="${accent}"/><rect x="990" y="${415 + i * 120}" width="400" height="12" rx="6" fill="#fff" fill-opacity="0.3"/>`).join("")}`,
  ads: () => `
    ${card(960, 220, 520, 440)}
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${1010 + i * 90}" y="${600 - (80 + i * 70)}" width="56" height="${80 + i * 70}" rx="10" fill="${i === 4 ? accent2 : accent}" fill-opacity="${0.5 + i * 0.1}"/>`).join("")}`,
  speed: () => `
    <path d="M1000 640 A 240 240 0 0 1 1480 640" fill="none" stroke="#fff" stroke-opacity="0.15" stroke-width="34" stroke-linecap="round"/>
    <path d="M1000 640 A 240 240 0 0 1 1420 470" fill="none" stroke="${accent}" stroke-width="34" stroke-linecap="round"/>
    <line x1="1240" y1="640" x2="1390" y2="500" stroke="${accent2}" stroke-width="10" stroke-linecap="round"/>
    <circle cx="1240" cy="640" r="22" fill="${accent2}"/>`,
};
const motif = (motifs[meta.coverMotif] ?? motifs.workflow)();

const titleSvg = titleLines
  .map((l, i) => `<text x="110" y="${330 + i * (fontSize + 14)}" font-family="Segoe UI, Arial, sans-serif" font-weight="800" font-size="${fontSize}" fill="#ffffff">${esc(l)}</text>`)
  .join("");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(226 48% 8%)"/>
      <stop offset="1" stop-color="hsl(236 42% 15%)"/>
    </linearGradient>
    <radialGradient id="glow" cx="0.78" cy="0.45" r="0.55">
      <stop offset="0" stop-color="${accent}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#glow)"/>
  ${net}
  ${motif}
  <rect x="110" y="190" width="${esc(meta.coverKicker ?? "").length * 17.5 + 52}" height="48" rx="24" fill="${accent}" fill-opacity="0.18" stroke="${accent}" stroke-width="2"/>
  <text x="135" y="222" font-family="Segoe UI, Arial, sans-serif" font-weight="700" font-size="22" letter-spacing="3" fill="${accent}">${esc(meta.coverKicker ?? "")}</text>
  ${titleSvg}
  <rect x="110" y="${330 + titleLines.length * (fontSize + 14) + 10}" width="120" height="8" rx="4" fill="${accent2}"/>
  <text x="110" y="800" font-family="Segoe UI, Arial, sans-serif" font-weight="600" font-size="28" fill="#ffffff" fill-opacity="0.75">Ali Khan · alikhn.com</text>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(outFile);
console.log("cover written:", outFile);
