import {
  ServicePage,
  serviceMetadata,
  type ServicePageContent,
} from "@/components/service-page";
import { whatsappBookingDemo } from "@/components/demo-scenarios";

const page: ServicePageContent = {
  path: "/services/whatsapp-chatbot",
  metaTitle: "WhatsApp Chatbot for Small Businesses",
  metaDescription:
    "A WhatsApp chatbot for small businesses: automatic replies to common questions, appointment booking and reminders, and lead capture, built with the official WhatsApp Business Platform, n8n and AI.",
  name: "WhatsApp chatbot",
  eyebrow: "Service",
  h1: "WhatsApp chatbot for small businesses",
  intro:
    "Many small businesses get the same questions on WhatsApp every day: prices, opening hours, availability, and booking requests. I build WhatsApp chatbots that answer those messages automatically, book and remind customers about appointments, and pass the conversation to you when a person is needed.",
  highlights: ["Answers customers 24/7", "Books and reminds automatically", "Hands over to you when needed"],
  sections: [
    {
      heading: "What a WhatsApp chatbot can do for your business",
      layout: "cards",
      items: [
        "Reply instantly to common questions such as prices, services, location and opening hours, at any time of day.",
        "Take booking requests and collect the details you need, such as name, service and preferred time.",
        "Send automated appointment reminders and confirmations so fewer customers forget or miss a booking.",
        "Capture new enquiries as leads and send them to you, a spreadsheet or your CRM.",
        "Hand the chat to a real person when a question needs you.",
      ],
    },
    {
      heading: "Who it's for",
      paragraphs: [
        "A WhatsApp chatbot suits almost any small business that gets messages from customers every day:",
      ],
      items: [
        "Barbers and hair salons: bookings, prices and reminders, without stopping mid-cut.",
        "Doctors, dentists and clinics: appointment requests, opening hours and reminders that reduce no-shows.",
        "Fast food, takeaways and food courts: menus, opening times, order questions and collection times.",
        "Driving instructors, tutors and other appointment-based services.",
        "Shops and local services that answer the same questions again and again.",
      ],
    },
    {
      heading: "Appointment booking and reminders on WhatsApp",
      paragraphs: [
        "For appointment-based businesses such as salons, barbers, driving instructors, clinics and tutors, booking is often where most of the back-and-forth happens. A WhatsApp booking flow can ask the right questions, check the options you offer and confirm the request in one conversation.",
        "Automated reminders can then go out before each appointment. Reminders are sent as approved WhatsApp message templates, which is how WhatsApp allows businesses to message customers outside an open conversation.",
      ],
    },
    {
      heading: "How I build it",
      paragraphs: [
        "I work with AI automation day to day, including WhatsApp assistants, AI calling agents and n8n workflows, alongside the websites and Google Ads work shown on my portfolio.",
      ],
      items: [
        "The official WhatsApp Business Platform (Cloud API) from Meta, so the bot runs on a verified business number.",
        "n8n workflows to connect WhatsApp to your calendar, booking system, Google Sheets or CRM.",
        "AI models such as OpenAI or Claude to understand free-text questions and reply in a natural way, using only the information you approve.",
        "Clear rules for when the bot should stop and pass the chat to you.",
      ],
    },
    {
      heading: "How a project works",
      layout: "steps",
      items: [
        "Understand: we go through the questions you get most and the tasks you want to automate.",
        "Plan: I map the conversation flow and the tools it needs to connect to.",
        "Build: I set up the WhatsApp number, the workflow and the replies.",
        "Review: we test it together with real example messages and adjust it before it goes live.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is a WhatsApp chatbot?",
      answer:
        "A WhatsApp chatbot is software connected to your business WhatsApp number that replies to customer messages automatically. It can answer common questions, collect booking details, send reminders and hand the chat to a person when needed.",
    },
    {
      question: "Can a WhatsApp chatbot book appointments and send reminders?",
      answer:
        "Yes. The chatbot can collect booking details in the chat, connect to a calendar or booking system through an automation tool such as n8n, and send reminder messages before the appointment using approved WhatsApp message templates.",
    },
    {
      question: "Do I need the WhatsApp Business API?",
      answer:
        "For a proper chatbot, yes. The normal WhatsApp Business app only offers simple greeting and away messages. A chatbot that answers questions, books appointments and connects to other tools runs on Meta's WhatsApp Business Platform, also called the Cloud API.",
    },
    {
      question: "Does WhatsApp charge for business messages?",
      answer:
        "Meta can charge for some business messages, depending on the message type and the customer's country. Replies inside a conversation the customer started are generally handled differently from messages the business starts, such as reminders. I check the current Meta pricing for your case before we start.",
    },
    {
      question: "Will customers know they are talking to a bot?",
      answer:
        "They should. I set the chatbot up to be clear about what it is and to offer a way to reach a real person, which also keeps trust with your customers.",
    },
  ],
  demo: {
    heading: "Live demo: an example barbershop",
    text: "Tap a button or type a question. Try booking a haircut to see the reminder a customer would get.",
    scenario: whatsappBookingDemo,
    video: {
      src: "demos/whatsapp-chatbot-demo.mp4",
      poster: "demos/whatsapp-chatbot-demo.jpg",
      caption: "Demo video: booking an appointment and the reminder message (example business).",
    },
  },
  related: [
    {
      label: "AI chatbot for business",
      href: "/services/ai-chatbot-for-business",
    },
    {
      label: "WhatsApp automation for small businesses with n8n and AI (blog)",
      href: "/blog/whatsapp-automation-small-business-n8n-ai",
    },
    {
      label: "Lead follow-up automation for US home service businesses (blog)",
      href: "/blog/lead-follow-up-automation-home-services-n8n",
    },
    { label: "n8n vs Zapier for UK small businesses (blog)", href: "/blog/n8n-vs-zapier-uk-small-business" },
    { label: "AI receptionist for phone calls", href: "/services/ai-receptionist" },
    { label: "Selected projects", href: "/#projects" },
  ],
};

export const metadata = serviceMetadata(page);

export default function WhatsAppChatbotPage() {
  return <ServicePage page={page} />;
}
