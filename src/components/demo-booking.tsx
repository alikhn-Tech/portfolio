"use client";

import React from "react";

/**
 * Booking and reminder demo, run entirely in the browser. It shows two sides
 * at once: the business diary and the customer's phone. After a booking the
 * clock jumps forward and the reminder arrives by itself. Nothing is sent or
 * stored; the barbershop, the customer and the times are example data.
 */

export type BookingScenario = {
  theme: "booking";
  business: string;
};

type Stage =
  | "pick"
  | "waiting"
  | "reminded"
  | "asked"
  | "moving"
  | "confirmed"
  | "done"
  | "cancelled";
type From = "auto" | "customer" | "person" | "time" | "owner";
type Message = { from: From; text: string };

const SERVICES = ["Haircut", "Beard trim"];
const DAYS = [
  { day: "Friday", before: "Thursday" },
  { day: "Saturday", before: "Friday" },
];
/** `early` is two hours before the slot, for the second reminder. */
const SLOTS = [
  { time: "10:00", early: "08:00" },
  { time: "13:30", early: "11:30" },
  { time: "16:00", early: "14:00" },
];
/** Already booked by someone else, so the demo can show a blocked slot. */
const TAKEN = "10:00";

const PROGRESS = ["Booked", "Reminder sent", "Confirmed"];

const LABELS: Partial<Record<From, string>> = {
  auto: "Sent automatically",
  person: "Jay, the barber · real person",
  owner: "What the owner sees",
};

const BUBBLES: Record<From, string> = {
  auto: "self-start bg-white text-gray-900",
  customer: "self-end bg-[#DCF8C6] text-gray-900",
  person: "self-start bg-amber-100 text-gray-900 ring-1 ring-amber-300",
  owner: "self-center bg-gray-900 text-white",
  time: "self-center bg-white/80 text-gray-700",
};

const PILL =
  "rounded-full border border-amber-700 px-3 py-1.5 text-xs font-medium text-amber-900 transition-colors hover:bg-amber-700 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-900";

const choice = (on: boolean) =>
  `rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-900 ${
    on
      ? "border-amber-700 bg-amber-700 text-white"
      : "border-gray-300 bg-white text-gray-800 hover:border-amber-700"
  }`;

export function DemoBooking({ scenario }: { scenario: BookingScenario }) {
  const [stage, setStage] = React.useState<Stage>("pick");
  const [service, setService] = React.useState(SERVICES[0]);
  const [dayIndex, setDayIndex] = React.useState(1);
  const [time, setTime] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [alert, setAlert] = React.useState("");
  const [messages, setMessages] = React.useState<Message[]>([]);
  const timers = React.useRef<number[]>([]);
  const logRef = React.useRef<HTMLDivElement>(null);
  const { day, before } = DAYS[dayIndex];

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };
  React.useEffect(() => clearTimers, []);

  React.useEffect(() => {
    const log = logRef.current;
    if (log) {
      log.scrollTop = log.scrollHeight;
    }
  }, [messages, alert]);

  const add = (from: From, text: string) =>
    setMessages((list) => [...list, { from, text }]);

  /** Run actions one after another; the reply buttons return after the last. */
  const play = (actions: Array<[delay: number, run: () => void]>) => {
    setBusy(true);
    let at = 0;
    actions.forEach(([delay, run], index) => {
      at += delay;
      timers.current.push(
        window.setTimeout(() => {
          run();
          if (index === actions.length - 1) {
            setBusy(false);
          }
        }, at),
      );
    });
  };

  const restart = () => {
    clearTimers();
    setStage("pick");
    setTime("");
    setAlert("");
    setBusy(false);
    setMessages([]);
  };

  const book = (slot: string) => {
    const reminder = `Hi Sam, a reminder of your ${service.toLowerCase()} tomorrow (${day}) at ${slot}. Can you still make it?`;
    setTime(slot);
    setStage("waiting");
    play([
      [500, () => add("auto", `✅ Booked: ${service}, ${day} at ${slot}. We'll remind you the day before.`)],
      [2600, () => add("time", `⏩ ${before}, ${slot} · the day before`)],
      [1100, () => setAlert(reminder)],
      [1500, () => {
        add("auto", reminder);
        setStage("reminded");
      }],
    ]);
  };

  const confirm = () => {
    const early = SLOTS.find((slot) => slot.time === time)?.early ?? "";
    const second = `See you at ${time} today, Sam. Reply here if you're running late.`;
    setAlert("");
    add("customer", "Yes, I'll be there 👍");
    setStage("confirmed");
    play([
      [900, () => add("auto", `Thanks Sam, you're confirmed for ${day} at ${time}.`)],
      [2200, () => add("time", `⏩ ${day}, ${early} · 2 hours before`)],
      [1000, () => setAlert(second)],
      [1300, () => {
        add("auto", second);
        setStage("done");
      }],
    ]);
  };

  const ask = () => {
    setAlert("");
    add("customer", "Can my son have a cut at the same time?");
    setStage("asked");
    play([
      [900, () => add("auto", "Good question. I've passed this to Jay, who will reply here.")],
      [2200, () => add("person", "Hi Sam, Jay here. Yes, bring him along. I've kept the chair next to yours free.")],
    ]);
  };

  const move = (slot: string) => {
    add("customer", `${slot} is better for me`);
    setTime(slot);
    setStage("reminded");
    play([
      [900, () => add("auto", `Done. Your ${service.toLowerCase()} is now ${day} at ${slot}. The old time is free again.`)],
    ]);
  };

  const cancel = () => {
    setAlert("");
    add("customer", "Sorry, I need to cancel");
    setStage("cancelled");
    play([
      [900, () => add("auto", "No problem, Sam. It's cancelled. Message us when you'd like a new time.")],
      [1200, () => add("owner", `${day} ${time} is free again. You can offer it to another customer.`)],
    ]);
  };

  /** How many of the three progress steps are done. */
  const reached =
    stage === "pick"
      ? 0
      : stage === "waiting" || stage === "cancelled"
        ? 1
        : stage === "confirmed" || stage === "done"
          ? 3
          : 2;

  const diaryNote = (slot: string) => {
    if (slot === TAKEN) {
      return { text: "Alex · booked", style: "bg-gray-200 text-gray-700" };
    }
    if (slot !== time) {
      return { text: "Free", style: "border border-dashed border-gray-400 text-gray-600" };
    }
    if (stage === "cancelled") {
      return { text: "Free again", style: "border border-dashed border-red-500 text-red-700" };
    }
    if (reached === 3) {
      return { text: "Sam · confirmed ✓", style: "bg-green-700 text-white" };
    }
    if (stage === "asked") {
      return { text: "Sam · question", style: "bg-amber-200 text-amber-950" };
    }
    return reached === 2
      ? { text: "Sam · reminded", style: "bg-amber-200 text-amber-950" }
      : { text: "Sam · booked", style: "bg-amber-100 text-amber-950" };
  };

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white text-gray-900 shadow-lg">
      <div className="flex items-center justify-between gap-3 bg-amber-700 px-4 py-3 text-white">
        <div>
          <p className="text-sm font-semibold leading-tight">{scenario.business}</p>
          <p className="text-xs leading-tight">Example business · booking and reminders</p>
        </div>
        <button
          type="button"
          onClick={restart}
          className="rounded-full border border-white/50 px-3 py-1 text-xs font-medium hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          Restart
        </button>
      </div>

      <ol className="grid grid-cols-3 gap-2 border-b border-gray-200 bg-amber-50 px-3 py-2 text-center text-[11px] font-semibold">
        {PROGRESS.map((label, index) => (
          <li
            key={label}
            className={`rounded-full px-2 py-1 ${
              index < reached ? "bg-amber-700 text-white" : "bg-white text-gray-600"
            }`}
          >
            {index < reached ? "✓ " : `${index + 1}. `}
            {label}
          </li>
        ))}
      </ol>

      {/* The business side. */}
      <div className="border-b border-gray-200 px-3 py-3">
        <p className="mb-2 text-xs font-semibold text-gray-700">Business diary: {day}</p>
        <ul className="grid grid-cols-3 gap-2 text-center text-[11px]">
          {SLOTS.map(({ time: slot }) => {
            const note = diaryNote(slot);
            return (
              <li key={slot} className={`rounded-lg px-1 py-2 transition-colors ${note.style}`}>
                <span className="block text-sm font-semibold">{slot}</span>
                {note.text}
              </li>
            );
          })}
        </ul>
      </div>

      {/* The customer side: a booking form first, then WhatsApp. */}
      {stage === "pick" ? (
        <div className="flex h-[390px] flex-col gap-4 px-4 py-4">
          <p className="text-xs font-semibold text-gray-700">Customer books a time</p>
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Service">
            {SERVICES.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={service === item}
                onClick={() => setService(item)}
                className={choice(service === item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2" role="group" aria-label="Day">
            {DAYS.map((item, index) => (
              <button
                key={item.day}
                type="button"
                aria-pressed={dayIndex === index}
                onClick={() => setDayIndex(index)}
                className={choice(dayIndex === index)}
              >
                {item.day}
              </button>
            ))}
          </div>
          <p className="text-sm text-gray-700">Pick a free time to book it:</p>
          <div className="grid grid-cols-3 gap-2">
            {SLOTS.map(({ time: slot }) => (
              <button
                key={slot}
                type="button"
                disabled={slot === TAKEN}
                onClick={() => book(slot)}
                className={`${choice(false)} disabled:cursor-not-allowed disabled:border-gray-200 disabled:bg-gray-100 disabled:text-gray-500 disabled:line-through`}
              >
                {slot}
              </button>
            ))}
          </div>
          <p className="text-xs text-gray-600">
            {TAKEN} is already taken, so it can&apos;t be booked twice.
          </p>
        </div>
      ) : (
        <>
          <div className="relative overflow-hidden">
            <p className="bg-[#075E54] px-4 py-1.5 text-xs font-semibold text-white">
              Sam&apos;s phone: WhatsApp
            </p>
            {alert ? (
              <div className="demo-alert absolute inset-x-3 top-9 z-10 rounded-xl border border-gray-200 bg-white p-3 shadow-xl">
                <p className="flex items-center gap-2 text-xs font-semibold">
                  <span
                    aria-hidden="true"
                    className="flex h-5 w-5 items-center justify-center rounded bg-[#25D366] text-[10px]"
                  >
                    🔔
                  </span>
                  New message from {scenario.business}
                  <span className="ml-auto font-normal text-gray-600">now</span>
                </p>
                <p className="mt-1 text-xs text-gray-700">{alert}</p>
              </div>
            ) : null}
            <div
              ref={logRef}
              role="log"
              aria-live="polite"
              aria-label="Messages on the customer's phone"
              className={`flex h-[300px] flex-col gap-2 overflow-y-auto bg-[#ECE5DD] px-3 pb-3 ${
                alert ? "pt-24" : "pt-3"
              }`}
            >
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`max-w-[88%] rounded-lg px-3 py-2 text-sm shadow-sm ${BUBBLES[message.from]}`}
                >
                  {LABELS[message.from] ? (
                    <span className="mb-0.5 block text-[11px] font-semibold opacity-75">
                      {LABELS[message.from]}
                    </span>
                  ) : null}
                  {message.text}
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-h-[3.85rem] flex-wrap items-center gap-2 border-t border-gray-200 px-3 py-3">
            {busy ? (
              <p className="text-xs text-gray-600">
                {stage === "asked"
                  ? "Jay has been told and is typing a reply…"
                  : "Nobody is typing. The system does this by itself…"}
              </p>
            ) : stage === "reminded" || stage === "asked" ? (
              <>
                <button type="button" onClick={confirm} className={PILL}>
                  Yes, I&apos;ll be there
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAlert("");
                    setStage("moving");
                  }}
                  className={PILL}
                >
                  Move it
                </button>
                <button type="button" onClick={cancel} className={PILL}>
                  Cancel
                </button>
                {stage === "reminded" ? (
                  <button type="button" onClick={ask} className={PILL}>
                    Ask a question
                  </button>
                ) : null}
              </>
            ) : stage === "moving" ? (
              <>
                {SLOTS.filter(({ time: slot }) => slot !== TAKEN && slot !== time).map(
                  ({ time: slot }) => (
                    <button key={slot} type="button" onClick={() => move(slot)} className={PILL}>
                      {day} {slot}
                    </button>
                  ),
                )}
                <button type="button" onClick={() => setStage("reminded")} className={PILL}>
                  Keep {time}
                </button>
              </>
            ) : (
              <button type="button" onClick={restart} className={PILL}>
                Try another booking
              </button>
            )}
          </div>
        </>
      )}

      <p className="border-t border-gray-200 bg-gray-50 px-4 py-2 text-center text-[11px] text-gray-600">
        Demo only: time is sped up, no real booking is made and nothing is sent
        or stored.
      </p>
    </div>
  );
}

export default DemoBooking;
