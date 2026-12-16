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
    "An AI receptionist for small businesses: it answers your phone by voice, books appointments, takes messages and puts urgent calls through. Try the voice demo.",
  name: "AI receptionist",
  eyebrow: "For phone calls",
  h1: "AI receptionist that answers your phone calls",
  intro:
    "Every missed call can be a missed customer. An AI receptionist is a voice on your phone line, not a chat window: it picks up, talks with the caller, books or takes a message, and puts urgent calls through to you. I build AI receptionists for small businesses that can't always get to the phone.",
  ctaLabel: "Get an AI receptionist",
  highlights: [
    "Answers calls 24/7, even when you're busy",
    "Puts urgent calls through to you",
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
        "Text the caller a confirmation after the call.",
        "Transfer urgent calls to you, following rules you choose.",
      ],
    },
    {
      heading: "Who it's for",
      paragraphs: [
        "An AI receptionist suits any business where the phone rings while you're busy with a customer: driving instructors on a lesson, barbers and salons mid-cut, clinics and dentists at the front desk, trades such as plumbers and electricians on a job, and restaurants and takeaways during the rush.",
        "If your customers write more than they call, a WhatsApp or website chatbot will help you more than a phone agent.",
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
      heading: "How an AI receptionist project works",
      layout: "steps",
      items: [
        "Understand: we go through the calls you get most and what should happen on each one.",
        "Plan: I write the call flow and choose the voice and the tools it connects to.",
        "Build: I set up the agent, the phone number and the workflows behind it.",
        "Review: we make test calls together and adjust it before it goes live.",
      ],
    },
  ],
  handoff: {
    heading: "When the call goes to a person",
    intro:
      "The AI receptionist takes the routine calls. You choose which calls should always reach you.",
    auto: {
      title: "The AI receptionist handles",
      items: [
        "Calls while you're with a customer, driving or closed",
        "Prices, opening hours and simple bookings",
        "Messages, with the caller's name, number and reason",
      ],
    },
    person: {
      title: "You handle",
      items: [
        "Urgent calls, such as someone running late or a burst pipe",
        "Upset callers and sensitive conversations",
        "Anyone who asks to speak to a person",
      ],
    },
    switchText:
      "the AI tells the caller it's putting them through and transfers the call to your phone. It can tell you who is calling and why before you speak. If you can't answer, it takes a message and sends it to you, so the caller isn't left waiting.",
  },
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
      question: "What is the difference between an AI receptionist and a chatbot?",
      answer:
        "An AI receptionist speaks on the phone, and a chatbot writes in a chat window on WhatsApp or your website. Choose the receptionist if customers call you, and a chatbot if they message you.",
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
      src: "demos/ai-receptionist-transfer.mp4",
      poster: "demos/ai-receptionist-transfer.jpg",
      caption: "Demo video with sound: the AI answers a phone call, then puts the caller through to the instructor (example business).",
    },
  },
  related: [
    { label: "WhatsApp chatbot for small businesses", href: "/services/whatsapp-chatbot" },
    { label: "Appointment booking and reminders", href: "/services/appointment-reminders" },
    { label: "AI chatbot for business websites", href: "/services/ai-chatbot-for-business" },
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
