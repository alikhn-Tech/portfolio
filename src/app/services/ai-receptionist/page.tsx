import {
  ServicePage,
  serviceMetadata,
  type ServicePageContent,
} from "@/components/service-page";
import { receptionistCallDemo } from "@/components/demo-scenarios";

const page: ServicePageContent = {
  path: "/services/ai-receptionist",
  metaTitle: "AI Receptionist for Small Businesses",
  metaDescription:
    "An AI receptionist and calling agent for small businesses: answers phone calls 24/7, books appointments, takes messages and sends you a summary. Try the free voice demo.",
  name: "AI receptionist",
  eyebrow: "AI calling agent",
  h1: "AI receptionist for small businesses",
  intro:
    "Every missed call can be a missed customer. I build AI receptionists that answer your phone in a natural voice, book appointments, answer common questions and take messages, then send you a summary of each call, so you can stay focused on your work.",
  ctaLabel: "Get an AI receptionist",
  highlights: [
    "Answers calls 24/7, even when you're busy",
    "Books appointments and takes messages",
    "Sends you a summary after every call",
  ],
  sections: [
    {
      heading: "What an AI receptionist can do",
      layout: "cards",
      items: [
        "Answer incoming calls straight away, day or night, with a natural-sounding voice.",
        "Answer common questions about your prices, services, location and opening hours.",
        "Book, move or cancel appointments in your calendar during the call.",
        "Take a message when you're busy, and send you the caller's name, number and reason for calling.",
        "Send the caller a text confirmation or reminder after the call.",
        "Transfer urgent calls to you, following rules you choose.",
      ],
    },
    {
      heading: "Who it's for",
      paragraphs: [
        "An AI receptionist suits any business where the phone rings while you're busy with a customer: driving instructors on a lesson, barbers and salons mid-cut, clinics and dentists at the front desk, trades such as plumbers and electricians on a job, and restaurants and takeaways during the rush.",
        "It is not a replacement for your team. It handles the routine calls, so the calls that need a person reach you with all the details ready.",
      ],
    },
    {
      heading: "How I build it",
      paragraphs: [
        "I have built several AI calling-agent projects. I build them on Retell AI, a platform made for voice agents, and connect them to your business with n8n workflows and API integrations.",
      ],
      items: [
        "A natural voice and a script written around your business, your prices and your rules.",
        "A phone number for the agent, or call forwarding from your existing number when you can't answer.",
        "n8n workflows to connect calls to your calendar, Google Sheets, CRM, email or WhatsApp.",
        "Clear limits: the agent only answers questions about your business and passes anything else to you.",
        "Testing with real example calls before it goes live.",
      ],
    },
    {
      heading: "How a project works",
      layout: "steps",
      items: [
        "Understand: we go through the calls you get most and what should happen on each one.",
        "Plan: I write the call flow and choose the voice and the tools it connects to.",
        "Build: I set up the agent, the phone number and the workflows behind it.",
        "Review: we make test calls together and adjust it before it goes live.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is an AI receptionist?",
      answer:
        "An AI receptionist is a voice agent that answers your business phone calls. It talks with callers in a natural voice, answers common questions, books appointments and takes messages, then sends you a summary.",
    },
    {
      question: "What is the difference between an AI receptionist and an AI calling agent?",
      answer:
        "An AI receptionist answers incoming calls. An AI calling agent can also make outgoing calls, for example to confirm appointments or follow up with new enquiries. Both can be built on the same setup.",
    },
    {
      question: "Can an AI receptionist book appointments?",
      answer:
        "Yes. It can check your available times and book, move or cancel an appointment during the call, through a connection to your calendar or booking system, then text the caller a confirmation.",
    },
    {
      question: "Can it transfer calls to me?",
      answer:
        "Yes. You decide which calls should come through to you, for example urgent requests, and the agent transfers them or takes a detailed message when you can't answer.",
    },
    {
      question: "How much does it cost to run?",
      answer:
        "A real phone agent has running costs: voice platforms and phone providers charge per minute of call time, plus a monthly fee for a phone number. The total depends on how many calls you get, so I estimate it for your business before we start. The demo on this page is free because it runs in your browser and makes no real phone call.",
    },
    {
      question: "Will callers know they're talking to AI?",
      answer:
        "They should. I set the agent up to introduce itself as an AI receptionist and to offer a way to reach a person, which keeps trust with your customers.",
    },
  ],
  demo: {
    heading: "Live demo: call the AI receptionist",
    text: "Demo with an example driving school: no real call or booking is made. Your speech is turned into text by your browser's own speech service (in Chrome, that is Google); this website stores nothing.",
    scenario: receptionistCallDemo,
    video: {
      src: "demos/ai-receptionist-demo.mp4",
      poster: "demos/ai-receptionist-demo.jpg",
      caption: "Demo video with sound: a caller books a driving lesson with the AI receptionist (example business).",
    },
  },
  related: [
    { label: "WhatsApp chatbot for small businesses", href: "/services/whatsapp-chatbot" },
    { label: "AI chatbot for business", href: "/services/ai-chatbot-for-business" },
    {
      label: "Lead follow-up automation for US home service businesses (blog)",
      href: "/blog/lead-follow-up-automation-home-services-n8n",
    },
    { label: "Selected projects", href: "/#projects" },
  ],
};

export const metadata = serviceMetadata(page);

export default function AiReceptionistPage() {
  return <ServicePage page={page} />;
}
