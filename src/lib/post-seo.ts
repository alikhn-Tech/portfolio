import type { PortableTextBlock } from "@portabletext/types";

/** Google cuts meta descriptions at about this length. */
const MAX_DESCRIPTION = 160;

/** Shorten a long meta description at a word boundary; short ones are unchanged. */
export function metaDescription(text: string) {
  if (text.length <= MAX_DESCRIPTION) {
    return text;
  }
  const cut = text.slice(0, MAX_DESCRIPTION);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "")}…`;
}

const FAQ_HEADING = /^(frequently asked questions|faqs?)\b/i;

function blockText(block: PortableTextBlock) {
  return block.children
    .map((child) =>
      "text" in child && typeof child.text === "string" ? child.text : "",
    )
    .join("")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Question and answer pairs from a post's "Frequently asked questions" section:
 * each sub-heading is a question and the text under it is the answer. Only text
 * that is visible on the page is used.
 */
export function extractFaqs(body: PortableTextBlock[] | null | undefined) {
  const faqs: Array<{ question: string; answer: string }> = [];
  let faqLevel = 0;
  let question = "";
  let answer: string[] = [];

  const flush = () => {
    if (question && answer.length > 0) {
      faqs.push({ question, answer: answer.join(" ") });
    }
    question = "";
    answer = [];
  };

  for (const block of body ?? []) {
    if (block._type !== "block") {
      continue;
    }
    const text = blockText(block);
    const level = Number(/^h([1-6])$/.exec(block.style ?? "")?.[1] ?? 0);

    if (level) {
      flush();
      if (FAQ_HEADING.test(text)) {
        faqLevel = level;
      } else if (faqLevel && level > faqLevel) {
        question = text;
      } else {
        faqLevel = 0;
      }
    } else if (question && text) {
      answer.push(text);
    }
  }
  flush();

  return faqs;
}
