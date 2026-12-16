import Link from "next/link";

export const SERVICE_PAGES = [
  {
    title: "WhatsApp chatbot for small businesses",
    href: "/services/whatsapp-chatbot",
    text: "Answers customer questions in WhatsApp, then passes the chat to you.",
  },
  {
    title: "AI chatbot for business websites",
    href: "/services/ai-chatbot-for-business",
    text: "A chat window on your website that answers from your own content and captures leads.",
  },
  {
    title: "AI receptionist for phone calls",
    href: "/services/ai-receptionist",
    text: "Answers your phone out loud, takes messages and puts urgent calls through.",
  },
  {
    title: "Appointment booking and reminders",
    href: "/services/appointment-reminders",
    text: "Takes the booking, then reminds the customer automatically before the visit.",
  },
] as const;

/**
 * Links to the service pages, each with a live demo. Shown on blog pages so
 * readers can move from an article to the matching service.
 */
export function ServicesCallout({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-labelledby="services-callout-heading"
      className={`rounded-2xl bg-gray-950 p-6 text-white sm:p-8 ${className}`}
    >
      <p
        id="services-callout-heading"
        className="mb-1 text-sm font-bold uppercase tracking-widest text-[#25D366]"
      >
        Try a live demo
      </p>
      <p className="mb-6 text-gray-300">
        Want this for your business? Each page has a demo you can try
        right now.
      </p>
      <ul className="grid gap-4 sm:grid-cols-2">
        {SERVICE_PAGES.map((page) => (
          <li key={page.href}>
            <Link
              href={page.href}
              className="block h-full rounded-xl border border-white/15 p-4 transition-colors hover:border-white/40 hover:bg-white/5"
            >
              <span className="block font-semibold">{page.title} →</span>
              <span className="mt-1 block text-sm text-gray-400">{page.text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default ServicesCallout;
