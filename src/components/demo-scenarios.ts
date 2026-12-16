import type { BookingScenario } from "./demo-booking";
import type { DemoScenario } from "./demo-chat";

/** Main menu shown after most answers. */
const flowerMenu = [
  { label: "Prices", next: "prices" },
  { label: "Delivery", next: "delivery" },
  { label: "Opening hours", next: "hours" },
  { label: "Wedding flowers", next: "wedding" },
  { label: "Talk to a person", next: "human" },
];

const afterPerson = [
  { label: "Back to the chatbot", next: "start" },
  { label: "Want a bot like this?", next: "hire" },
];

/**
 * WhatsApp chatbot demo for a made-up flower shop: quick answers first, then a
 * team member joins the same chat. Names, prices and hours are example data.
 */
export const whatsappChatDemo: DemoScenario = {
  business: "Demo Flowers",
  subtitle: "Example business · WhatsApp chatbot",
  theme: "whatsapp",
  steps: {
    start: {
      say: [
        "Hi 👋 Welcome to Demo Flowers. I'm the automatic assistant.",
        "Ask me about prices, delivery or opening hours. For anything special, I'll bring in Maya from the shop.",
      ],
      options: flowerMenu,
    },
    prices: {
      say: ["Our bouquets:\n• Small: £25\n• Medium: £40\n• Large: £60\n(Example prices for this demo.)"],
      options: flowerMenu,
    },
    delivery: {
      say: ["Yes, we deliver. Order before 14:00 for same-day delivery in the city. Delivery is £5. (Example details.)"],
      options: flowerMenu,
    },
    hours: {
      say: ["The shop is open Monday to Saturday, 9:00 to 18:00. I reply here at any time."],
      options: flowerMenu,
    },
    wedding: {
      say: ["Lovely! Maya plans weddings herself. Roughly how many tables need flowers?"],
      options: [
        { label: "Up to 10", next: "handover", set: { size: "up to 10 tables" } },
        { label: "More than 10", next: "handover", set: { size: "more than 10 tables" } },
        { label: "Not sure yet", next: "handover", set: { size: "number of tables not decided" } },
      ],
    },
    handover: {
      say: ["Thanks. I'm passing you to Maya now with your answers, so you won't need to repeat anything."],
      person: {
        name: "Maya",
        say: ["Hi, it's Maya from the shop 🌷 I can see it's wedding flowers, {size}. Do you have a colour in mind?"],
      },
      options: afterPerson,
      later: {
        note: "What the owner receives",
        say: "New enquiry: wedding flowers, {size}. The bot has stopped and Maya is replying.",
      },
    },
    human: {
      say: ["No problem. I'm passing this chat to Maya now, with everything you've written so far."],
      person: { name: "Maya", say: ["Hi, it's Maya from the shop. How can I help?"] },
      options: afterPerson,
    },
    hire: {
      say: [
        "This demo was built by Ali Khan. He sets up WhatsApp chatbots like this for real businesses, on your own business number.",
        "Use the Contact button on this page, or message him on WhatsApp, to talk about your business.",
      ],
      options: [{ label: "Back to the demo", next: "start" }],
    },
    offtopic: {
      say: ["Sorry, I can only help with Demo Flowers: prices, delivery, opening hours and orders."],
      options: flowerMenu,
    },
    fallback: {
      say: ["I'm not sure about that one, so I won't guess. Pick a topic, or talk to a person:"],
      options: flowerMenu,
    },
  },
  keywords: [
    { words: ["ali khan", "who built", "who made", "your developer", "a bot like", "chatbot for my", "bot for my", "build me"], next: "hire" },
    { words: ["human", "person", "someone", "staff", "maya", "complain", "refund", "wrong"], next: "human" },
    { words: ["wedding"], next: "wedding" },
    { words: ["deliver", "same day", "same-day", "send flowers"], next: "delivery" },
    { words: ["price", "cost", "how much", "£", "bouquet", "fee"], next: "prices" },
    { words: ["open", "hour", "close", "when"], next: "hours" },
    { words: ["hi", "hello", "hey", "menu", "start"], next: "start" },
  ],
};

/** Booking and reminder demo for a made-up barbershop. */
export const bookingReminderDemo: BookingScenario = {
  business: "Demo Barbers",
  theme: "booking",
};

const siteMenu = [
  { label: "What services do you offer?", next: "services" },
  { label: "How much is it?", next: "pricing" },
  { label: "Leave my details", next: "lead" },
  { label: "Talk to a person", next: "human" },
  { label: "Want a bot like this?", next: "hire" },
];

/**
 * Website assistant demo for a made-up home-cleaning company: answers
 * questions from approved info, captures a lead and hands over.
 */
export const websiteAssistantDemo: DemoScenario = {
  business: "Demo Cleaning Co.",
  subtitle: "Example business · website assistant",
  theme: "website",
  steps: {
    start: {
      say: [
        "Hello! I'm the assistant for Demo Cleaning Co. I answer from the company's own information.",
        "Ask me a question, or pick one below.",
      ],
      options: siteMenu,
    },
    services: {
      say: [
        "We offer regular home cleaning, end-of-tenancy cleaning and office cleaning, in the city and nearby areas. (Example details for this demo.)",
      ],
      options: siteMenu,
    },
    pricing: {
      say: [
        "Regular home cleaning starts from £18 an hour. End-of-tenancy and office cleaning are quoted after a short form, because the size of the job varies. (Example prices.)",
      ],
      options: [
        { label: "Get a quote", next: "lead" },
        { label: "Back to menu", next: "start" },
      ],
    },
    lead: {
      say: ["Happy to help. What's your first name?"],
      input: { key: "name", placeholder: "Type your first name", next: "leadType" },
    },
    leadType: {
      say: ["Thanks, {name}. What kind of cleaning do you need?"],
      options: [
        { label: "Home cleaning", next: "leadDone", set: { service: "home cleaning" } },
        { label: "End of tenancy", next: "leadDone", set: { service: "end-of-tenancy cleaning" } },
        { label: "Office cleaning", next: "leadDone", set: { service: "office cleaning" } },
      ],
    },
    leadDone: {
      say: [
        "Got it: {service} for {name}. The team will contact you within one working day.",
        "In a real setup, these details go straight to the owner's email, a Google Sheet or the CRM.",
      ],
      options: [{ label: "Back to menu", next: "start" }],
      later: {
        note: "What the owner receives",
        say: "New website lead: {name}, {service}. Your next step: call or email to agree the quote.",
      },
    },
    human: {
      say: [
        "Sure. The team replies by phone or email during working hours. Leave your details and someone will contact you.",
      ],
      options: [
        { label: "Leave my details", next: "lead" },
        { label: "Back to menu", next: "start" },
      ],
    },
    hire: {
      say: [
        "This demo was built by Ali Khan. He sets up website chatbots like this for real businesses, using your own content and tools.",
        "Use the Contact button on this page, or message him on WhatsApp, to talk about your business.",
      ],
      options: [{ label: "Back to the demo", next: "start" }],
    },
    offtopic: {
      say: [
        "That's outside what I'm allowed to help with. I only answer questions about Demo Cleaning Co.'s services, prices and quotes.",
      ],
      options: siteMenu,
    },
    fallback: {
      say: [
        "I don't have an approved answer for that, so I won't guess. Leave your details and the team will answer you, or pick a topic:",
      ],
      options: siteMenu,
    },
  },
  keywords: [
    { words: ["ali khan", "who built", "who made", "your developer", "a bot like", "chatbot for my", "bot for my", "build me"], next: "hire" },
    { words: ["price", "cost", "how much", "quote", "£", "rate"], next: "pricing" },
    { words: ["service", "offer", "do you do", "clean"], next: "services" },
    { words: ["contact", "call me", "details", "book"], next: "lead" },
    { words: ["human", "person", "someone", "staff"], next: "human" },
    { words: ["hi", "hello", "hey", "menu", "start"], next: "start" },
  ],
};

const callMenu = [
  { label: "I'm running late today", next: "transfer", match: ["running late", "late for", "be late", "i'm late", "urgent", "emergency"] },
  { label: "How much are lessons?", next: "prices", match: ["price", "cost", "how much", "charge"] },
  { label: "Book a lesson", next: "book", match: ["book", "lesson", "appointment"] },
  { label: "Leave a message", next: "message", match: ["message", "call back", "callback"] },
  { label: "Speak to the instructor", next: "human", match: ["instructor", "speak to", "talk to", "person", "human"] },
];

const yesNo = (yes: string, no: string) => [
  { label: "Yes", next: yes, match: ["yes", "yeah", "yep", "sure", "please", "ok", "okay"] },
  { label: "No", next: no, match: ["no", "nope", "not now", "that's all", "that is all", "nothing"] },
];

/**
 * Voice-call receptionist for a made-up driving school. The business name,
 * prices and times are example data; the page says so outside the call.
 */
export const receptionistCallDemo: DemoScenario = {
  business: "Bright Start Driving School",
  subtitle: "AI receptionist",
  theme: "call",
  steps: {
    start: {
      say: [
        "Hello, thanks for calling Bright Start Driving School. I'm the AI receptionist.",
        "I can book a lesson, tell you our prices, or take a message for the instructor. How can I help?",
      ],
      options: callMenu,
    },
    prices: {
      say: [
        "Lessons are £32 an hour, and a block of ten hours is £300.",
        "Would you like to book a lesson?",
      ],
      options: yesNo("book", "anything"),
    },
    book: {
      say: ["Of course. Are you a complete beginner, or have you had lessons before?"],
      options: [
        { label: "I'm a beginner", next: "day", set: { level: "beginner" }, match: ["beginner", "first", "never", "new", "complete"] },
        { label: "I've had lessons", next: "day", set: { level: "refresher" }, match: ["had lessons", "before", "some", "experience", "refresher", "yes"] },
      ],
    },
    day: {
      say: ["Great. Which day suits you best, Thursday or Saturday?"],
      options: [
        { label: "Thursday", next: "time", set: { day: "Thursday" }, match: ["thursday"] },
        { label: "Saturday", next: "time", set: { day: "Saturday" }, match: ["saturday", "weekend"] },
      ],
    },
    time: {
      say: ["On {day} I have ten in the morning or two in the afternoon. Which would you like?"],
      options: [
        { label: "10 am", next: "name", set: { time: "10 am" }, match: ["10", "ten", "morning", "a.m"] },
        { label: "2 pm", next: "name", set: { time: "2 pm" }, match: ["2", "two", "afternoon", "p.m"] },
      ],
    },
    name: {
      say: ["Perfect. And what's your first name, please?"],
      input: { key: "name", placeholder: "Your first name", next: "confirm" },
    },
    confirm: {
      say: [
        "Thank you, {name}. You're booked for a two hour {level} lesson on {day} at {time}.",
        "I'll text you the details now, and a reminder the day before. Is there anything else I can help with?",
      ],
      options: [
        { label: "No, that's all", next: "bye", match: ["no", "nope", "that's all", "that is all", "nothing", "bye", "thanks", "thank you"] },
        { label: "How much are lessons?", next: "prices", match: ["price", "cost", "how much"] },
      ],
      later: {
        note: "Text sent to the caller",
        say: "Bright Start Driving School: {name}, your {level} lesson is booked for {day} at {time}. Reply C to cancel.",
      },
    },
    message: {
      say: ["Sure. What's your first name, so the instructor knows who to call back?"],
      input: { key: "name", placeholder: "Your first name", next: "messageDone" },
    },
    human: {
      say: [
        "The instructor is out on a lesson right now, so I can't put you through.",
        "I can take your name and they'll call you back today. What's your first name?",
      ],
      input: { key: "name", placeholder: "Your first name", next: "messageDone" },
    },
    transfer: {
      say: [
        "Thanks for telling me. That's one for the instructor, so I'm putting you through now.",
        "I'll pass on what you've told me, so you won't have to repeat it. One moment.",
      ],
      endLabel: "Put through to the instructor",
      later: {
        note: "What the instructor sees",
        say: "Call from the AI receptionist: a learner with a lesson today is running late.",
      },
    },
    messageDone: {
      say: [
        "Thanks, {name}. I've passed your message on, and the instructor will call you back today.",
        "Is there anything else I can help with?",
      ],
      options: [
        { label: "No, that's all", next: "bye", match: ["no", "nope", "that's all", "nothing", "bye", "thanks"] },
        { label: "Book a lesson", next: "book", match: ["book", "lesson"] },
      ],
      later: {
        note: "What the owner receives",
        say: "Missed call handled: {name} asked for a call back. Summary and number sent to your phone.",
      },
    },
    anything: {
      say: ["No problem. Is there anything else I can help with today?"],
      options: [
        ...callMenu,
        { label: "No, that's all", next: "bye", match: ["no", "nope", "that's all", "nothing", "bye"] },
      ],
    },
    bye: {
      say: ["Thanks for calling Bright Start Driving School. Have a great day. Goodbye!"],
    },
    hire: {
      say: [
        "This AI receptionist was set up by Ali Khan. He builds AI receptionists and calling agents for real businesses, with your own phone number, calendar and tools.",
        "Use the contact button on this page to talk about your business.",
      ],
      options: callMenu,
    },
    offtopic: {
      say: [
        "Sorry, I can only help with Bright Start Driving School: lessons, prices, bookings and messages. How can I help with those?",
      ],
      options: callMenu,
    },
    fallback: {
      say: [
        "Sorry, I didn't quite catch that. I can book a lesson, tell you our prices, or take a message.",
      ],
      options: callMenu,
    },
  },
  keywords: [
    { words: ["running late", "late for", "be late", "i'm late", "urgent", "emergency"], next: "transfer" },
    { words: ["ali khan", "who built", "who made", "who set", "receptionist like", "agent like", "build me", "for my business"], next: "hire" },
    { words: ["price", "cost", "how much", "£", "fee"], next: "prices" },
    { words: ["book", "lesson", "appoint", "slot", "available"], next: "book" },
    { words: ["message", "call back", "call me", "callback"], next: "message" },
    { words: ["instructor", "human", "person", "someone", "speak to", "talk to"], next: "human" },
    { words: ["bye", "that's all", "no thanks"], next: "bye" },
    { words: ["hi", "hello", "hey", "menu", "start", "help"], next: "start" },
  ],
};
