import {
  ServicePage,
  serviceMetadata,
  type ServicePageContent,
} from "@/components/service-page";
import { whatsappChatDemo } from "@/components/demo-scenarios";

const page: ServicePageContent = {
  path: "/services/whatsapp-chatbot",
  metaTitle: "WhatsApp Chatbot for Small Businesses",
  metaDescription:
    "A WhatsApp chatbot for small businesses: it answers customer questions in WhatsApp, collects enquiries and passes the chat to you when a person is needed.",
  name: "WhatsApp chatbot",
  eyebrow: "For WhatsApp messages",
  h1: "WhatsApp chatbot that answers customer messages for you",
  ctaLabel: "Get a WhatsApp chatbot",
  intro:
    "A WhatsApp chatbot replies to the messages customers already send to your business number: prices, delivery, opening hours, \"do you have this?\". I build WhatsApp chatbots for small businesses that answer the repeated questions straight away, then bring you into the same chat when a customer needs a person.",
  highlights: [
    "Replies inside WhatsApp, day or night",
    "Collects the details of each enquiry",
    "You take over in the same chat",
  ],
  sections: [
    {
      heading: "What a WhatsApp chatbot does",
      layout: "cards",
      items: [
        "Answers common questions about prices, products, delivery, location and opening hours.",
        "Understands normal messages, so customers can type the way they usually do.",
        "Asks a few questions about a new enquiry, so you have the details before you reply.",
        "Sends each enquiry to your phone, a Google Sheet or your CRM.",
        "Says so when it doesn't know an answer, instead of guessing.",
        "Brings you into the chat for orders, complaints and special requests.",
      ],
    },
    {
      heading: "Who it's for",
      paragraphs: [
        "A WhatsApp chatbot fits businesses whose customers already message them on WhatsApp and wait too long for a reply:",
      ],
      items: [
        "Florists, bakeries and shops: prices, stock, delivery and custom orders.",
        "Takeaways and restaurants: menus, opening times and collection questions.",
        "Local services: areas covered, rough prices and photos of the job.",
        "Online sellers who answer the same product questions every day.",
      ],
    },
    {
      heading: "How I build it",
      items: [
        "The official WhatsApp Business Platform (Cloud API) from Meta, on your own business number.",
        "AI models such as OpenAI or Claude to understand free-text questions, using only the information you approve.",
        "n8n workflows to send enquiries to your phone, Google Sheets or CRM.",
        "Written rules for when the bot must stop and call a person.",
      ],
    },
    {
      heading: "Mainly need bookings and reminders?",
      paragraphs: [
        "This page is about answering messages. If your problem is taking appointments and customers not turning up, look at the booking and reminders service instead. It works from your calendar and messages customers first, before each visit. The two can share one WhatsApp number.",
      ],
    },
    {
      heading: "How a WhatsApp chatbot project works",
      layout: "steps",
      items: [
        "Collect: you show me the WhatsApp questions you get most often.",
        "Write: we agree the answers, and which questions must always go to you.",
        "Connect: I set up your business number, the chatbot and the alerts to your phone.",
        "Test: we send it real example messages, fix weak answers, then switch it on.",
      ],
    },
  ],
  handoff: {
    heading: "When you step into the WhatsApp chat",
    intro:
      "The chatbot handles the repeated questions. Anything that needs judgement comes to you or your team.",
    auto: {
      title: "The chatbot handles",
      items: [
        "Prices, delivery areas and opening hours",
        "Messages that arrive at night or while you're busy",
        "First questions about a new enquiry",
      ],
    },
    person: {
      title: "You handle",
      items: [
        "Complaints, refunds and upset customers",
        "Custom orders and special prices",
        "Any customer who asks for a person",
      ],
    },
    switchText:
      "you get an alert with the conversation so far, the chatbot goes quiet, and you reply from the same WhatsApp number. The customer stays in one chat and doesn't repeat anything. When you're finished, the chatbot can take over again.",
  },
  faqs: [
    {
      question: "What is a WhatsApp chatbot?",
      answer:
        "A WhatsApp chatbot is software connected to your business WhatsApp number that replies to customer messages automatically. It answers common questions, collects the details of new enquiries and passes the chat to a person when needed.",
    },
    {
      question: "What is the difference between a WhatsApp chatbot and appointment reminders?",
      answer:
        "With a WhatsApp chatbot, the customer writes first and the bot answers. With appointment reminders, your business writes first: the system reads your calendar and messages the customer before the visit. You can have one or both on the same number.",
    },
    {
      question: "Can I take over the chat from the bot?",
      answer:
        "Yes. You get an alert with the conversation so far and reply yourself, and the bot stays quiet while you do. Customers can also ask for a person at any time.",
    },
    {
      question: "Do I need the WhatsApp Business API?",
      answer:
        "For a chatbot like this, yes. The normal WhatsApp Business app offers simple tools such as greeting and away messages. A chatbot that understands questions and connects to your other tools runs on Meta's WhatsApp Business Platform, also called the Cloud API.",
    },
    {
      question: "Does WhatsApp charge for business messages?",
      answer:
        "Meta charges for messages sent through its Business Platform, depending on the message type and the customer's country. In 2026 Meta also announced charges for replies to customers, not only for messages the business starts. I check the current Meta prices for your case before we start.",
    },
    {
      question: "Will customers know they are talking to a bot?",
      answer:
        "They should. I set the chatbot up to say what it is and to offer a real person, which keeps trust with your customers.",
    },
  ],
  demo: {
    heading: "Live demo: message an example flower shop",
    text: "Ask about prices or delivery, then tap Wedding flowers to see a person take over the chat.",
    scenario: whatsappChatDemo,
    video: {
      src: "demos/whatsapp-chatbot-handover.mp4",
      poster: "demos/whatsapp-chatbot-handover.jpg",
      caption: "Demo video with sound: the chatbot answers a question, then Maya from the shop takes over (example business).",
    },
  },
  related: [
    { label: "Appointment booking and reminders", href: "/services/appointment-reminders" },
    { label: "AI chatbot for business websites", href: "/services/ai-chatbot-for-business" },
    { label: "AI receptionist for phone calls", href: "/services/ai-receptionist" },
    {
      label: "WhatsApp Business automated messages: a simple guide (blog)",
      href: "/blog/whatsapp-automated-messages-small-business",
    },
    {
      label: "WhatsApp automation for UK salons and barbers (blog)",
      href: "/blog/whatsapp-automation-uk-salons-barbers",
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
    { label: "Selected projects", href: "/#projects" },
  ],
};

export const metadata = serviceMetadata(page);

export default function WhatsAppChatbotPage() {
  return <ServicePage page={page} />;
}
