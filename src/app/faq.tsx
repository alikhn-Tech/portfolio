import { Typography } from "@/components/ui";
import { absoluteUrl, serializeJsonLd } from "@/lib/seo";

/** Answers use only facts already stated on the site (process, payment terms,
 *  time zones, ownership). Do not add prices, results or reviews here. */
export const FAQS = [
  {
    question: "Do you work with small businesses in the UK, US, Canada and Australia?",
    answer:
      "Yes. I build websites, set up AI and n8n automations, and manage Google Ads for small and mid-sized businesses in the UK, US, Canada and Australia. You deal with one person for all three, so nothing gets lost between different suppliers.",
  },
  {
    question: "How does the free 20-minute audit work?",
    answer:
      "Send me a message on WhatsApp or email. We book a short call, look at your website, your manual tasks and your ads, and agree what is worth fixing first. There is no obligation to hire me afterwards.",
  },
  {
    question: "How do pricing and payment work?",
    answer:
      "Before any work starts you get a written scope with a fixed price, so there are no surprise bills. Payment is 50% upfront and 50% when the work is delivered.",
  },
  {
    question: "How do we work across time zones?",
    answer:
      "For UK clients, my working day overlaps with yours (UK 9 to 5 is 2 to 10 PM in Pakistan), so we can talk live. For US and Canada clients, work is done while you sleep and is ready to review in the morning. For Australian clients, your afternoon overlaps with my morning, so we can talk live then.",
  },
  {
    question: "Who owns the website, automations and ad accounts?",
    answer:
      "You do. Everything is set up in your name and handed over with simple documentation, so you are never locked in and can switch providers at any time.",
  },
  {
    question: "Do I need any technical knowledge?",
    answer:
      "No. I explain everything in plain language, handle the technical setup, and show you how to use what I build.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${absoluteUrl("/")}#faq`,
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function Faq() {
  return (
    <section data-reveal id="faq" className="scroll-mt-24 px-8 py-20">
      <div className="container mx-auto mb-12 text-center">
        <Typography color="blue-gray" className="mb-2 font-bold uppercase">
          FAQ
        </Typography>
        <Typography variant="h2" color="blue-gray" className="mb-4">
          Common Questions
        </Typography>
        <Typography
          variant="lead"
          className="mx-auto w-full !text-gray-500 lg:w-8/12"
        >
          What small business owners usually ask before we start.
        </Typography>
      </div>

      <div className="container mx-auto max-w-3xl">
        {FAQS.map((faq) => (
          <div key={faq.question} className="border-t border-gray-200 py-6">
            <Typography
              as="h3"
              variant="h6"
              color="blue-gray"
              className="mb-2"
            >
              {faq.question}
            </Typography>
            <Typography className="font-normal !text-gray-600">
              {faq.answer}
            </Typography>
          </div>
        ))}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqSchema) }}
      />
    </section>
  );
}
