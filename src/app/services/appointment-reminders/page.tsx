import {
  ServicePage,
  serviceMetadata,
  type ServicePageContent,
} from "@/components/service-page";
import { whatsappBookingDemo } from "@/components/demo-scenarios";

const page: ServicePageContent = {
  path: "/services/appointment-reminders",
  metaTitle: "Automated Appointment Reminders",
  metaDescription:
    "Automated appointment reminders by WhatsApp, SMS or email for small businesses, connected to your calendar or booking system so fewer customers miss a booking.",
  name: "Automated appointment reminders",
  eyebrow: "Service",
  h1: "Automated appointment reminders for small businesses",
  ctaLabel: "Get reminders like this",
  intro:
    "Automated appointment reminders are messages your business sends on its own before each booking, by WhatsApp, SMS or email, so customers remember to turn up or can rebook in time. I set up reminder and booking automations that connect to the calendar or booking tool you already use, so nobody on your team has to send them by hand.",
  highlights: [
    "WhatsApp, SMS or email",
    "Works with your existing calendar",
    "Confirm, cancel or rebook in one reply",
  ],
  sections: [
    {
      heading: "What automated appointment reminders can do",
      layout: "cards",
      items: [
        "Send a confirmation as soon as a booking is made, with the date, time, address and what to bring.",
        "Send reminders before the appointment, for example the day before and a few hours before.",
        "Let customers reply to confirm, cancel or ask to rebook, so you can fill the slot.",
        "Take new bookings on WhatsApp and add them to your calendar or booking system.",
        "Notify you or your team when a customer cancels or asks for a different time.",
        "Send a short follow-up after the visit, such as a thank-you or a link to book the next appointment.",
      ],
    },
    {
      heading: "Who it's for",
      paragraphs: [
        "Any business that runs on appointments and loses time or money when customers forget:",
      ],
      items: [
        "Barbers, hair salons and beauty clinics.",
        "Dentists, physiotherapists, clinics and other health practices.",
        "Driving instructors, tutors and coaches.",
        "Trades and home services that book site visits and quotes.",
        "Consultants, accountants and other professional services.",
      ],
    },
    {
      heading: "WhatsApp, SMS or email: which channel?",
      paragraphs: [
        "The best channel is the one your customers already read. In many countries that is WhatsApp; for others it is a text message or email. Many businesses use more than one: an email confirmation with the full details and a short WhatsApp or SMS reminder before the visit.",
        "WhatsApp reminders run on Meta's official WhatsApp Business Platform and use pre-approved message templates. Meta charges for some business messages and has changed its pricing more than once, so I check the current Meta and SMS prices for your country before we start. Customers should agree to receive reminders, and every message should make it easy to opt out.",
      ],
    },
    {
      heading: "Works with the tools you already use",
      paragraphs: [
        "You don't need to switch to a new booking app. I build the reminders as n8n workflows that read your bookings and send the messages, and I connect them to the tools you use today, for example:",
      ],
      items: [
        "Google Calendar or Microsoft Outlook calendars.",
        "Booking tools that offer an API or webhooks, such as Calendly or Cal.com.",
        "A Google Sheet or a CRM where you keep your bookings.",
        "The official WhatsApp Business Platform, an SMS provider such as Twilio, and your email.",
      ],
    },
    {
      heading: "How a project works",
      layout: "steps",
      items: [
        "Understand: we go through how customers book today and where no-shows and late cancellations happen.",
        "Plan: I choose the channels, write the reminder messages with you and decide when each one goes out.",
        "Build: I connect your calendar or booking tool, set up the messages and get WhatsApp templates approved.",
        "Review: we test it with real example bookings and adjust it before it goes live.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is an automated appointment reminder?",
      answer:
        "It is a message your business sends automatically before a booking, by WhatsApp, SMS or email. It reminds the customer of the date and time and can let them confirm, cancel or rebook with a quick reply.",
    },
    {
      question: "When should appointment reminders be sent?",
      answer:
        "A common setup is a confirmation when the booking is made, a reminder the day before and a short reminder a few hours before. The right timing depends on your business, so we choose it together.",
    },
    {
      question: "Can reminders be sent on WhatsApp?",
      answer:
        "Yes. Businesses send WhatsApp reminders through Meta's WhatsApp Business Platform using pre-approved message templates. The normal WhatsApp Business app cannot send automatic reminders on a schedule.",
    },
    {
      question: "Do I need new booking software?",
      answer:
        "Usually not. The reminders can read bookings from the calendar, booking tool, spreadsheet or CRM you already use, as long as it can share its data through an integration, an API or a webhook.",
    },
    {
      question: "How much do the messages cost?",
      answer:
        "Email reminders cost little or nothing to send. SMS and WhatsApp messages are charged by the provider and Meta, and prices depend on the country and message type. I check the current prices for your case before we start.",
    },
  ],
  demo: {
    heading: "Live demo: booking and reminder on WhatsApp",
    text: "Tap a button or type a message. Book a haircut at this example barbershop to see the reminder a customer would get.",
    scenario: whatsappBookingDemo,
    video: {
      src: "demos/whatsapp-chatbot-demo.mp4",
      poster: "demos/whatsapp-chatbot-demo.jpg",
      caption: "Demo video: booking an appointment and the reminder message (example business).",
    },
  },
  related: [
    { label: "WhatsApp chatbot for small businesses", href: "/services/whatsapp-chatbot" },
    { label: "AI receptionist for phone calls", href: "/services/ai-receptionist" },
    { label: "AI chatbot for business", href: "/services/ai-chatbot-for-business" },
    {
      label: "WhatsApp automation for small businesses with n8n and AI (blog)",
      href: "/blog/whatsapp-automation-small-business-n8n-ai",
    },
    { label: "Selected projects", href: "/#projects" },
  ],
};

export const metadata = serviceMetadata(page);

export default function AppointmentRemindersPage() {
  return <ServicePage page={page} />;
}
