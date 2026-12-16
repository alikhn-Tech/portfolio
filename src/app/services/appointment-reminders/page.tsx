import {
  ServicePage,
  serviceMetadata,
  type ServicePageContent,
} from "@/components/service-page";
import { bookingReminderDemo } from "@/components/demo-scenarios";

const page: ServicePageContent = {
  path: "/services/appointment-reminders",
  metaTitle: "Automated Appointment Reminders and Booking",
  metaDescription:
    "Appointment booking with automated reminders by WhatsApp, SMS or email. Customers book a free time, get reminded, and confirm, move or cancel in one tap.",
  name: "Appointment booking and reminders",
  eyebrow: "For appointments",
  h1: "Appointment booking with automated reminders",
  ctaLabel: "Get booking and reminders",
  intro:
    "Automated appointment reminders are messages your business sends by itself before each booking, by WhatsApp, SMS or email. I set up the whole path: the customer books a free time, it goes in your calendar, the reminder goes out the day before, and they confirm, move or cancel. Nobody has to remember to send anything.",
  highlights: [
    "Only offers times that are really free",
    "Reminders go out by themselves",
    "Cancelled times open up again",
  ],
  sections: [
    {
      heading: "What happens from booking to visit",
      layout: "cards",
      items: [
        "The customer picks a free time, and it is saved in your calendar so it can't be booked twice.",
        "A confirmation goes out straight away with the date, time and address.",
        "The day before, a reminder arrives on the customer's phone without anyone sending it.",
        "The customer confirms, moves or cancels with a quick reply, and your calendar updates.",
        "If they cancel, you're told at once, so you can offer the time to someone else.",
        "A short message a few hours before helps people arrive on time.",
      ],
    },
    {
      heading: "Who it's for",
      paragraphs: [
        "Any business that runs on appointments and loses time or money when customers forget:",
      ],
      items: [
        "Barbers, hair salons and beauty clinics.",
        "Dentists, physiotherapists and other health practices.",
        "Driving instructors, tutors and coaches.",
        "Trades and home services that book site visits and quotes.",
        "Consultants, accountants and other professional services.",
      ],
    },
    {
      heading: "WhatsApp, SMS or email: which channel?",
      paragraphs: [
        "The best channel is the one your customers already read. In many countries that is WhatsApp; for others it is a text message or email. Many businesses use more than one: an email confirmation with the full details and a short WhatsApp or SMS reminder before the visit.",
        "WhatsApp reminders run on Meta's official WhatsApp Business Platform and use message templates that Meta approves first. Customers should agree to receive reminders, and every message should make it easy to opt out.",
      ],
    },
    {
      heading: "Works with the tools you already use",
      paragraphs: [
        "You usually don't need a new booking app. I build the workflow in n8n and connect it to what you use today, for example:",
      ],
      items: [
        "Google Calendar or Microsoft Outlook calendars.",
        "Booking tools that offer an API or webhooks, such as Calendly or Cal.com.",
        "A Google Sheet or a CRM where you keep your bookings.",
        "The official WhatsApp Business Platform, an SMS provider such as Twilio, and your email.",
      ],
    },
    {
      heading: "How a booking and reminder project works",
      layout: "steps",
      items: [
        "Map: we look at how customers book today, and where they forget or cancel late.",
        "Decide: we choose the channel, the wording and when each reminder goes out.",
        "Connect: I link your calendar and get the WhatsApp templates approved.",
        "Test: we make, move and cancel example bookings before it goes live.",
      ],
    },
  ],
  handoff: {
    heading: "When a person steps into a booking",
    intro:
      "The system does the routine part on time, every time. You stay in charge of your diary and of anything unusual.",
    auto: {
      title: "The system handles",
      items: [
        "Offering free times and saving the booking",
        "Confirmations and reminders, sent on schedule",
        "Simple replies: confirm, move or cancel",
      ],
    },
    person: {
      title: "You handle",
      items: [
        "Questions in reply to a reminder, such as \"can I bring my son too?\"",
        "Late cancellations and filling the empty time",
        "Exceptions to your rules, such as opening early for a regular customer",
      ],
    },
    switchText:
      "if a customer replies with anything other than confirm, move or cancel, the message goes to you with their name and booking next to it. You can also change or block any time in your own calendar, and the system follows it.",
  },
  faqs: [
    {
      question: "What is an automated appointment reminder?",
      answer:
        "It is a message your business sends automatically before a booking, by WhatsApp, SMS or email. It reminds the customer of the date and time and lets them confirm, cancel or move the booking with a quick reply.",
    },
    {
      question: "How does the system know when to send a reminder?",
      answer:
        "It reads the bookings in your calendar or booking tool. When a booking reaches the time you chose, for example 24 hours before, it sends the message to that customer by itself.",
    },
    {
      question: "When should appointment reminders be sent?",
      answer:
        "A common setup is a confirmation when the booking is made, a reminder the day before and a short reminder a few hours before. The right timing depends on your business, so we choose it together.",
    },
    {
      question: "Can reminders be sent on WhatsApp?",
      answer:
        "Yes. Businesses send WhatsApp reminders through Meta's WhatsApp Business Platform using pre-approved message templates. The normal WhatsApp Business app cannot read your calendar and send reminders on a schedule.",
    },
    {
      question: "Do I need new booking software?",
      answer:
        "Usually not. The reminders can read bookings from the calendar, booking tool, spreadsheet or CRM you already use, as long as it can share its data through an integration, an API or a webhook.",
    },
    {
      question: "How much do the messages cost?",
      answer:
        "Email reminders cost little or nothing to send. SMS and WhatsApp messages are charged by the SMS provider and Meta, and prices depend on the country and message type. I check the current prices for your case before we start.",
    },
  ],
  demo: {
    heading: "Live demo: book a time, then watch the reminder arrive",
    text: "Pick a free time at this example barbershop. The demo jumps to the day before, so you see the reminder land on the customer's phone.",
    scenario: bookingReminderDemo,
    video: {
      src: "demos/booking-reminder-demo.mp4",
      poster: "demos/booking-reminder-demo.jpg",
      caption: "Demo video with sound: a booking goes in the diary, and the reminder arrives by itself the day before (example business).",
    },
  },
  related: [
    { label: "WhatsApp chatbot for small businesses", href: "/services/whatsapp-chatbot" },
    { label: "AI receptionist for phone calls", href: "/services/ai-receptionist" },
    { label: "AI chatbot for business websites", href: "/services/ai-chatbot-for-business" },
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
