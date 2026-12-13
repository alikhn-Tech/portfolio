import type { DemoScenario } from "./demo-chat";

/** Main menu shown after most answers. */
const barberMenu = [
  { label: "Book an appointment", next: "book" },
  { label: "Prices", next: "prices" },
  { label: "Opening hours", next: "hours" },
  { label: "Talk to a person", next: "human" },
  { label: "Want a bot like this?", next: "hire" },
];

/**
 * WhatsApp booking demo for a made-up barbershop. Names, prices and hours are
 * example data only.
 */
export const whatsappBookingDemo: DemoScenario = {
  business: "Demo Barbers",
  subtitle: "Example business · demo chatbot",
  theme: "whatsapp",
  steps: {
    start: {
      say: [
        "Hi 👋 Welcome to Demo Barbers. I'm the automatic assistant.",
        "I can book you in, share prices and opening hours, or pass you to the team. What would you like?",
      ],
      options: barberMenu,
    },
    prices: {
      say: ["Our prices:\n• Haircut: £20\n• Beard trim: £12\n• Haircut + beard: £28\n(Example prices for this demo.)"],
      options: barberMenu,
    },
    hours: {
      say: ["We're open Monday to Saturday, 9:00 to 18:00, and closed on Sunday."],
      options: barberMenu,
    },
    human: {
      say: [
        "No problem. I've passed this chat to the team and someone will reply here soon.",
        "In a real setup, the owner gets a notification with the conversation so far.",
      ],
      options: [{ label: "Back to menu", next: "start" }],
    },
    book: {
      say: ["Great. Which service would you like?"],
      options: [
        { label: "Haircut", next: "day", set: { service: "Haircut" } },
        { label: "Beard trim", next: "day", set: { service: "Beard trim" } },
        { label: "Haircut + beard", next: "day", set: { service: "Haircut + beard" } },
      ],
    },
    day: {
      say: ["Which day suits you?"],
      options: [
        { label: "Tomorrow", next: "time", set: { day: "tomorrow" } },
        { label: "Friday", next: "time", set: { day: "Friday" } },
        { label: "Saturday", next: "time", set: { day: "Saturday" } },
      ],
    },
    time: {
      say: ["These times are free {day}:"],
      options: [
        { label: "10:00", next: "name", set: { time: "10:00" } },
        { label: "13:30", next: "name", set: { time: "13:30" } },
        { label: "16:00", next: "name", set: { time: "16:00" } },
      ],
    },
    name: {
      say: ["Nearly done. What name should I put the booking under?"],
      input: { key: "name", placeholder: "Type your first name", next: "confirm" },
    },
    confirm: {
      say: [
        "✅ Booked: {service}, {day} at {time}, for {name}.",
        "You'll get a reminder here on WhatsApp before your appointment. Reply CHANGE any time to move it.",
      ],
      options: [
        { label: "Book another", next: "book" },
        { label: "Back to menu", next: "start" },
      ],
      later: {
        note: "Reminder preview",
        say: "Hi {name}, a reminder of your {service} {day} at {time} at Demo Barbers. Reply 1 to confirm or 2 to change.",
      },
    },
    hire: {
      say: [
        "This demo was built by Ali Khan. He sets up chatbots like this for real businesses, connected to your own WhatsApp number, calendar and tools.",
        "Use the Contact button on this page, or message him on WhatsApp, to talk about your business.",
      ],
      options: [{ label: "Back to the demo", next: "start" }],
    },
    offtopic: {
      say: [
        "Sorry, I can only help with Demo Barbers: bookings, prices and opening hours. I can't help with other topics.",
      ],
      options: barberMenu,
    },
    fallback: {
      say: [
        "Sorry, I didn't catch that. I can help with bookings, prices and opening hours at Demo Barbers. Pick one of these:",
      ],
      options: barberMenu,
    },
  },
  keywords: [
    { words: ["ali khan", "who built", "who made", "your developer", "a bot like", "chatbot for my", "bot for my", "build me"], next: "hire" },
    { words: ["book", "appoint", "slot", "available", "cut me"], next: "book" },
    { words: ["price", "cost", "how much", "£", "fee"], next: "prices" },
    { words: ["open", "hour", "close", "when"], next: "hours" },
    { words: ["human", "person", "someone", "staff", "call"], next: "human" },
    { words: ["hi", "hello", "hey", "menu", "start"], next: "start" },
  ],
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
        say: "New lead from website chat: {name}, interested in {service}.",
      },
    },
    human: {
      say: [
        "Sure. I've flagged this chat for the team; someone will pick it up during working hours.",
      ],
      options: [{ label: "Back to menu", next: "start" }],
    },
    hire: {
      say: [
        "This demo was built by Ali Khan. He sets up chatbots like this for real businesses, connected to your own WhatsApp number, calendar and tools.",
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
        "I don't have an approved answer for that, so I won't guess. I can pass it to the team, or you can pick a topic:",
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
  { label: "Book a lesson", next: "book", match: ["book", "lesson", "appointment"] },
  { label: "How much are lessons?", next: "prices", match: ["price", "cost", "how much", "charge"] },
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
    { words: ["ali khan", "who built", "who made", "who set", "receptionist like", "agent like", "build me", "for my business"], next: "hire" },
    { words: ["price", "cost", "how much", "£", "fee"], next: "prices" },
    { words: ["book", "lesson", "appoint", "slot", "available"], next: "book" },
    { words: ["message", "call back", "call me", "callback"], next: "message" },
    { words: ["instructor", "human", "person", "someone", "speak to", "talk to"], next: "human" },
    { words: ["bye", "that's all", "no thanks"], next: "bye" },
    { words: ["hi", "hello", "hey", "menu", "start", "help"], next: "start" },
  ],
};
