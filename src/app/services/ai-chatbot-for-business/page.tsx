import {
  ServicePage,
  serviceMetadata,
  type ServicePageContent,
} from "@/components/service-page";
import { websiteAssistantDemo } from "@/components/demo-scenarios";

const page: ServicePageContent = {
  path: "/services/ai-chatbot-for-business",
  metaTitle: "AI Chatbot for Business Websites",
  metaDescription:
    "An AI chatbot for your business website: it answers visitors from your own content, captures their details as a lead and passes hard questions to your team.",
  name: "AI chatbot for business websites",
  eyebrow: "For your website",
  h1: "AI chatbot for business websites",
  ctaLabel: "Get a website chatbot",
  intro:
    "An AI chatbot for business is a chat window on your website. It answers visitors' questions from your own pages, prices and policies, then asks for their details so you can follow up. I build them for small and mid-size businesses that get visitors but not enough enquiries.",
  highlights: [
    "Answers from your own content",
    "Turns visitors into leads",
    "Passes hard questions to your team",
  ],
  sections: [
    {
      heading: "What a website chatbot does",
      layout: "cards",
      items: [
        "Answers visitors while they are still on your page, so they don't have to search or wait for an email.",
        "Uses your service pages, FAQs, price lists and policies as its only source.",
        "Asks a few questions to understand what the visitor needs.",
        "Collects a name and contact details, and sends the lead to your email, Google Sheet or CRM.",
        "Points visitors to the right page, form or phone number.",
        "Shows you what people ask, so you can improve your website.",
      ],
    },
    {
      heading: "Who it's for",
      paragraphs: [
        "A website chatbot makes sense when people already visit your site, from Google or from ads, and have questions before they buy:",
      ],
      items: [
        "Service companies that quote for each job, such as cleaning, repairs or moving.",
        "Professional firms with many services, where visitors aren't sure which one they need.",
        "Online shops with questions about delivery, returns and sizes.",
        "Businesses paying for ads that want more enquiries from the same visitors.",
      ],
    },
    {
      heading: "How I build it",
      items: [
        "AI models such as OpenAI or Claude to understand questions written in everyday language.",
        "Your own content as the source for answers, with clear limits on what the chatbot may say.",
        "A chat window that matches your website's colours and works on phones.",
        "n8n workflows to send each lead to your email, Google Sheets or CRM.",
      ],
    },
    {
      heading: "Do your customers message you on WhatsApp instead?",
      paragraphs: [
        "This chatbot lives on your website and talks to visitors who may not know you yet. If most of your customers already write to your WhatsApp number, the WhatsApp chatbot is the better place to start.",
      ],
    },
    {
      heading: "How a website chatbot project works",
      layout: "steps",
      items: [
        "Gather: you share your services, prices, policies and the questions visitors ask.",
        "Set limits: we agree what it may answer and what goes to your team.",
        "Install: I add the chat window to your website and connect your lead list.",
        "Improve: we test it with real questions and correct the answers before launch.",
      ],
    },
  ],
  handoff: {
    heading: "When your team takes over from the website chat",
    intro:
      "The chatbot starts the conversation. A person from your team finishes it and wins the customer.",
    auto: {
      title: "The chatbot handles",
      items: [
        "Questions your website content already answers",
        "First details: what the visitor needs, their name and how to reach them",
        "Polite refusals for anything outside your business",
      ],
    },
    person: {
      title: "Your team handles",
      items: [
        "Final quotes and anything you need to promise",
        "Questions the chatbot has no approved answer for",
        "The follow-up call or email that turns a lead into a customer",
      ],
    },
    switchText:
      "when the chatbot isn't sure, it says so and asks for contact details. Your team receives the question, the details and the whole chat, so the first call starts from what the visitor already said.",
  },
  faqs: [
    {
      question: "What is an AI chatbot for business?",
      answer:
        "It is a chat assistant, usually on your website, that uses an AI language model to understand customer questions and reply in plain language, based on information about your business. It can also collect contact details and send them to you as a lead.",
    },
    {
      question: "How is a website chatbot different from a WhatsApp chatbot?",
      answer:
        "A website chatbot talks to visitors while they browse your site, and its main job is to answer questions and collect their details. A WhatsApp chatbot answers people who message your business number, and you can continue in the same chat later. Some businesses use both.",
    },
    {
      question: "How is an AI chatbot different from a rule-based chatbot?",
      answer:
        "A rule-based chatbot follows fixed buttons and keywords. An AI chatbot can understand questions written in many different ways. A good setup often combines both: AI for understanding, and fixed rules for collecting details and passing to a person.",
    },
    {
      question: "Will the chatbot give wrong answers?",
      answer:
        "AI models can make mistakes, so I limit the chatbot to information you approve, test it with real questions, and set it to pass anything uncertain to a person instead of guessing.",
    },
    {
      question: "Can it work on my current website?",
      answer:
        "Usually yes. A chat window is added with a small piece of code, so it can go on most websites, including WordPress, Shopify and custom sites, as long as you can edit the site's code or settings.",
    },
    {
      question: "Which AI does the chatbot use?",
      answer:
        "I usually work with OpenAI or Claude models, connected through n8n or a direct API integration. The choice depends on the task and your budget.",
    },
  ],
  demo: {
    heading: "Live demo: a chat window on an example website",
    text: "Ask this example cleaning company a question, then leave your details to see the lead the owner would receive.",
    scenario: websiteAssistantDemo,
    video: {
      src: "demos/website-chatbot-demo.mp4",
      poster: "demos/website-chatbot-demo.jpg",
      caption: "Demo video with sound: a website visitor asks a question and becomes a lead for the team (example business).",
    },
  },
  related: [
    { label: "WhatsApp chatbot for small businesses", href: "/services/whatsapp-chatbot" },
    { label: "Appointment booking and reminders", href: "/services/appointment-reminders" },
    { label: "AI receptionist for phone calls", href: "/services/ai-receptionist" },
    {
      label: "AI chatbot for small business websites in the US: setup guide (blog)",
      href: "/blog/ai-chatbot-small-business-website-us",
    },
    { label: "AI chatbot UK GDPR checklist (blog)", href: "/blog/ai-chatbot-uk-gdpr-checklist" },
    {
      label: "Bilingual English-French AI chatbot for Canadian businesses (blog)",
      href: "/blog/bilingual-ai-chatbot-canada-english-french",
    },
    {
      label: "Lead follow-up automation for US home service businesses (blog)",
      href: "/blog/lead-follow-up-automation-home-services-n8n",
    },
    { label: "Selected projects", href: "/#projects" },
  ],
};

export const metadata = serviceMetadata(page);

export default function AiChatbotPage() {
  return <ServicePage page={page} />;
}
