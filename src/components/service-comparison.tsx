import Link from "next/link";
import { Typography } from "./ui";

const OPTIONS = [
  {
    href: "/services/whatsapp-chatbot",
    name: "WhatsApp chatbot",
    pick: "Customers keep messaging you on WhatsApp and you can't reply fast enough.",
    where: "WhatsApp chat",
    job: "Answers questions and collects enquiries",
    person: "Takes over in the same WhatsApp chat",
    accent: "border-t-[#25D366]",
  },
  {
    href: "/services/appointment-reminders",
    name: "Booking and reminders",
    pick: "People book and then forget to turn up, or you send reminders by hand.",
    where: "Your calendar, then a message to the customer",
    job: "Takes the booking and sends the reminders",
    person: "Answers unusual requests and fills cancelled slots",
    accent: "border-t-amber-600",
  },
  {
    href: "/services/ai-chatbot-for-business",
    name: "Website AI chatbot",
    pick: "Visitors look at your website and leave without asking anything.",
    where: "A chat window on your website",
    job: "Answers from your own content and captures leads",
    person: "Follows up the lead by phone or email",
    accent: "border-t-sky-600",
  },
  {
    href: "/services/ai-receptionist",
    name: "AI receptionist",
    pick: "The phone rings while you're busy and you miss the call.",
    where: "Phone calls",
    job: "Answers out loud, books and takes messages",
    person: "Gets urgent calls put through",
    accent: "border-t-indigo-600",
  },
] as const;

/** "Which one do I need?" guide, shown on every AI service page. */
export function ServiceComparison({ current }: { current: string }) {
  return (
    <section id="compare" className="scroll-mt-24 bg-gray-50 px-8 py-20">
      <div className="container mx-auto max-w-6xl">
        <Typography as="h2" variant="h2" color="blue-gray" className="mb-4 text-3xl sm:text-4xl">
          Which one do I need?
        </Typography>
        <Typography className="mb-10 max-w-2xl font-normal !text-gray-600">
          Start from the problem you have today. Each service does one job, and
          they can be joined together later.
        </Typography>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {OPTIONS.map((option) => {
            const here = option.href === current;
            return (
              <li
                key={option.href}
                className={`flex flex-col rounded-2xl border border-t-4 bg-white p-5 ${option.accent} ${
                  here
                    ? "border-x-gray-900 border-b-gray-900 shadow-lg"
                    : "border-x-gray-200 border-b-gray-200"
                }`}
              >
                <h3 className="text-lg font-semibold text-gray-900">{option.name}</h3>
                <p className="mt-2 text-gray-700">{option.pick}</p>
                <dl className="my-5 space-y-3 border-t border-gray-200 pt-4 text-sm">
                  <div>
                    <dt className="font-semibold text-gray-900">Where it works</dt>
                    <dd className="text-gray-600">{option.where}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-900">Its job</dt>
                    <dd className="text-gray-600">{option.job}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-gray-900">What a person does</dt>
                    <dd className="text-gray-600">{option.person}</dd>
                  </div>
                </dl>
                {here ? (
                  <p className="mt-auto text-sm font-semibold text-gray-900">You are on this page</p>
                ) : (
                  <Link
                    href={option.href}
                    className="mt-auto text-sm font-semibold text-gray-900 underline underline-offset-4 hover:no-underline"
                  >
                    See the {option.name} demo
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default ServiceComparison;
