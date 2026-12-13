import {
  ServicePage,
  serviceMetadata,
  type ServicePageContent,
} from "@/components/service-page";
import { websiteAssistantDemo } from "@/components/demo-scenarios";

const page: ServicePageContent = {
  path: "/services/ai-chatbot-for-business",
  metaTitle: "AI Chatbot for Business",
  metaDescription:
    "AI chatbots for small and mid-size businesses: answer customer questions on your website or WhatsApp, capture leads and automate routine tasks, built with OpenAI or Claude and n8n.",
  name: "AI chatbot for business",
  eyebrow: "Service",
  h1: "AI chatbot for business",
  intro:
    "An AI chatbot can answer customer questions on your website or WhatsApp, collect enquiries and take routine tasks off your team. I build AI chatbots for small and mid-size businesses that use your own information, connect to the tools you already use, and know when to hand over to a person.",
  highlights: ["Answers from your own information", "Captures leads while you sleep", "Knows when to pass to a person"],
  sections: [
    {
      heading: "What an AI chatbot can do",
      layout: "cards",
      items: [
        "Answer questions about your services, prices, policies and opening hours using information you provide and approve.",
        "Qualify enquiries by asking a few questions, then send the lead to your email, a spreadsheet or your CRM.",
        "Help customers book, reschedule or get reminders for appointments.",
        "Work on your website, on WhatsApp, or both, with the same underlying workflow.",
        "Pass the conversation to a real person when a question is outside what it should answer.",
      ],
    },
    {
      heading: "Where it fits",
      paragraphs: [
        "An AI chatbot is most useful when your business gets a steady flow of similar questions, or when enquiries arrive outside working hours and wait until the next day. It is not a replacement for your team; it handles the repetitive part so people can focus on the conversations that need them.",
      ],
    },
    {
      heading: "How I build it",
      paragraphs: [
        "I work with AI automation day to day, including chatbots, WhatsApp assistants, AI calling agents and n8n workflows, as well as Next.js websites.",
      ],
      items: [
        "AI models such as OpenAI or Claude to understand questions written in everyday language.",
        "Your own content, such as service lists, FAQs and policies, as the source for answers, so the bot does not make things up about your business.",
        "n8n workflows and API integrations to connect the chatbot to your website, WhatsApp, calendar, Google Sheets or CRM.",
        "Testing with real example questions before launch, and clear limits on what the bot should and should not answer.",
      ],
    },
    {
      heading: "How a project works",
      layout: "steps",
      items: [
        "Understand: we list the questions and tasks the chatbot should handle.",
        "Plan: I choose the channel (website, WhatsApp or both) and the tools it connects to.",
        "Build: I set up the chatbot, its knowledge and the workflow behind it.",
        "Review: we test it together, adjust the answers and then put it live.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is an AI chatbot for business?",
      answer:
        "It is a chat assistant on your website or messaging channels that uses an AI language model to understand customer questions and reply in plain language, based on information about your business. It can also collect details and trigger tasks through automation tools.",
    },
    {
      question: "How is an AI chatbot different from a rule-based chatbot?",
      answer:
        "A rule-based chatbot follows fixed buttons and keywords. An AI chatbot can understand questions written in many different ways. A good setup often combines both: AI for understanding, and fixed rules for actions such as bookings and handover to a person.",
    },
    {
      question: "Can the chatbot work on WhatsApp as well as my website?",
      answer:
        "Yes. The same workflow can serve a website chat widget and a WhatsApp business number. See the WhatsApp chatbot page for how the WhatsApp side works.",
    },
    {
      question: "Will the chatbot give wrong answers?",
      answer:
        "AI models can make mistakes, so I limit the chatbot to information you approve, test it with real questions, and set it to pass anything uncertain to a person instead of guessing.",
    },
    {
      question: "Which AI does the chatbot use?",
      answer:
        "I usually work with OpenAI or Claude models, connected through n8n or a direct API integration. The choice depends on the task, the channel and your budget.",
    },
  ],
  demo: {
    heading: "Live demo: an example cleaning company",
    text: "Ask a question, request a quote or leave your details to see what the owner would receive.",
    scenario: websiteAssistantDemo,
    video: {
      src: "demos/ai-chatbot-demo.mp4",
      poster: "demos/ai-chatbot-demo.jpg",
      caption: "Demo video: answering a question and capturing a lead (example business).",
    },
  },
  related: [
    { label: "WhatsApp chatbot for small businesses", href: "/services/whatsapp-chatbot" },
    {
      label: "WhatsApp automation for small businesses with n8n and AI (blog)",
      href: "/blog/whatsapp-automation-small-business-n8n-ai",
    },
    {
      label: "Bilingual English-French AI chatbot for Canadian businesses (blog)",
      href: "/blog/bilingual-ai-chatbot-canada-english-french",
    },
    {
      label: "Lead follow-up automation for US home service businesses (blog)",
      href: "/blog/lead-follow-up-automation-home-services-n8n",
    },
    { label: "AI receptionist for phone calls", href: "/services/ai-receptionist" },
    { label: "Selected projects", href: "/#projects" },
  ],
};

export const metadata = serviceMetadata(page);

export default function AiChatbotPage() {
  return <ServicePage page={page} />;
}
