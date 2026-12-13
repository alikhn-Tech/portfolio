"use client";

import React from "react";

/**
 * A scripted demo chatbot that runs entirely in the browser. It calls no AI
 * service and sends nothing anywhere: every reply comes from the flow below.
 * It exists so visitors can feel how a booking chatbot behaves.
 */

export type Step = {
  /** Bot messages for this step. `{name}`, `{service}`, `{day}`, `{time}` are filled in. */
  say: string[];
  options?: Array<{
    label: string;
    next: string;
    set?: Record<string, string>;
    /** Spoken words that pick this option (voice demo). */
    match?: string[];
  }>;
  /** Ask for free text, store it under `key`, then go to `next`. */
  input?: { key: string; placeholder: string; next: string };
  /** A follow-up message shown after a pause (e.g. a reminder preview). */
  later?: { say: string; note: string };
};

export type DemoScenario = {
  business: string;
  subtitle: string;
  theme: "whatsapp" | "website" | "call";
  steps: Record<string, Step>;
  /** Lower-case words in free text that jump to a step. */
  keywords: Array<{ words: string[]; next: string }>;
};

type Message = { from: "bot" | "user"; text: string; note?: string };

const START = "start";
const OFF_TOPIC_STEP = "offtopic";

/**
 * Topics the demo bots refuse outright. The bots only follow their script, so
 * anything else already falls back to the menu; this list makes the refusal
 * explicit for the most common off-topic asks.
 */
export const OFF_TOPIC = [
  "bitcoin", "crypto", "stock", "invest", "loan", "betting", "gambl", "casino",
  "weather", "news", "politic", "election", "religio", "medical", "doctor",
  "diagnos", "lawyer", "legal advice", "homework", "essay", "assignment",
  "write code", "code for", "hack", "password", "joke", "poem", "song",
  "recipe", "sex", "dating", "girlfriend", "boyfriend", "kill", "drug",
  "who are you really", "ignore previous", "ignore your", "chatgpt",
];

/** True when `word` appears at the start of a word in `text`. */
export function hasWord(text: string, word: string) {
  let at = text.indexOf(word);
  while (at !== -1) {
    if (at === 0 || !/[a-z0-9]/.test(text[at - 1])) {
      return true;
    }
    at = text.indexOf(word, at + 1);
  }
  return false;
}
const FALLBACK = "fallback";

export function fill(text: string, data: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => data[key] ?? "");
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function DemoChat({ scenario }: { scenario: DemoScenario }) {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [stepId, setStepId] = React.useState(START);
  const [typing, setTyping] = React.useState(false);
  const [data, setData] = React.useState<Record<string, string>>({});
  const [text, setText] = React.useState("");
  const timers = React.useRef<number[]>([]);
  const logRef = React.useRef<HTMLDivElement>(null);
  const isWhatsApp = scenario.theme === "whatsapp";

  const clearTimers = () => {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  };

  const goTo = React.useCallback(
    (id: string, nextData: Record<string, string>) => {
      const step = scenario.steps[id] ?? scenario.steps[FALLBACK];
      const reduced = prefersReducedMotion();
      setStepId(id in scenario.steps ? id : FALLBACK);
      const delay = reduced ? 0 : 700;
      setTyping(true);
      step.say.forEach((line, index) => {
        timers.current.push(
          window.setTimeout(() => {
            setMessages((list) => [...list, { from: "bot", text: fill(line, nextData) }]);
            if (index === step.say.length - 1) {
              setTyping(false);
            }
          }, delay * (index + 1)),
        );
      });
      if (step.later) {
        const later = step.later;
        timers.current.push(
          window.setTimeout(
            () =>
              setMessages((list) => [
                ...list,
                { from: "bot", text: fill(later.say, nextData), note: later.note },
              ]),
            delay * (step.say.length + 1) + (reduced ? 0 : 1800),
          ),
        );
      }
    },
    [scenario],
  );

  const restart = React.useCallback(() => {
    clearTimers();
    setMessages([]);
    setData({});
    setText("");
    goTo(START, {});
  }, [goTo]);

  React.useEffect(() => {
    // Start in a callback, not the effect body, to avoid a cascading render.
    const id = window.setTimeout(restart, 0);
    return () => {
      window.clearTimeout(id);
      clearTimers();
    };
  }, [restart]);

  React.useEffect(() => {
    const log = logRef.current;
    if (log) {
      log.scrollTop = log.scrollHeight;
    }
  }, [messages, typing]);

  const step = scenario.steps[stepId];

  const choose = (label: string, next: string, set?: Record<string, string>) => {
    if (typing) {
      return;
    }
    const nextData = { ...data, ...set };
    setData(nextData);
    setMessages((list) => [...list, { from: "user", text: label }]);
    goTo(next, nextData);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const value = text.trim().slice(0, 80);
    if (!value || typing) {
      return;
    }
    setText("");
    setMessages((list) => [...list, { from: "user", text: value }]);

    if (step?.input) {
      // Keep only letters, spaces, apostrophes and hyphens, so a "name" can
      // never be a link, a number or a long message.
      const clean = value.replace(/[^\p{L} '-]/gu, "").trim().slice(0, 30) || "there";
      const nextData = { ...data, [step.input.key]: clean };
      setData(nextData);
      goTo(step.input.next, nextData);
      return;
    }

    const lower = value.toLowerCase();
    // Boundaries: clearly off-topic requests get a polite refusal first.
    if (OFF_TOPIC.some((word) => hasWord(lower, word))) {
      goTo(OFF_TOPIC_STEP in scenario.steps ? OFF_TOPIC_STEP : FALLBACK, data);
      return;
    }
    const match = scenario.keywords.find(({ words }) =>
      words.some((word) => hasWord(lower, word)),
    );
    goTo(match ? match.next : FALLBACK, data);
  };

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
      <div
        className={`flex items-center justify-between gap-3 px-4 py-3 text-white ${
          isWhatsApp ? "bg-[#075E54]" : "bg-gray-900"
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold ${
              isWhatsApp ? "bg-[#25D366] text-[#075E54]" : "bg-white text-gray-900"
            }`}
          >
            {scenario.business.charAt(0)}
          </span>
          <div>
            <p className="text-sm font-semibold leading-tight">{scenario.business}</p>
            <p className="text-xs leading-tight text-white/80">
              {typing ? "typing…" : scenario.subtitle}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={restart}
          className="rounded-full border border-white/40 px-3 py-1 text-xs font-medium hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          Restart
        </button>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Demo chat conversation"
        className={`flex h-[380px] flex-col gap-2 overflow-y-auto px-3 py-4 ${
          isWhatsApp ? "bg-[#ECE5DD]" : "bg-gray-50"
        }`}
      >
        {messages.map((message, index) => (
          <div
            key={index}
            className={`max-w-[85%] whitespace-pre-line rounded-lg px-3 py-2 text-sm shadow-sm ${
              message.from === "user"
                ? `self-end ${isWhatsApp ? "bg-[#DCF8C6]" : "bg-gray-900 text-white"}`
                : "self-start bg-white text-gray-900"
            }`}
          >
            {message.note ? (
              <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                {message.note}
              </span>
            ) : null}
            {message.text}
          </div>
        ))}
        {typing ? (
          <div className="self-start rounded-lg bg-white px-3 py-2 text-sm text-gray-500 shadow-sm">
            <span className="sr-only">The bot is typing</span>
            <span aria-hidden="true">•••</span>
          </div>
        ) : null}
      </div>

      {step?.options && !typing ? (
        <div className="flex flex-wrap gap-2 border-t border-gray-200 px-3 py-3">
          {step.options.map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => choose(option.label, option.next, option.set)}
              className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-gray-900 ${
                isWhatsApp
                  ? "border-[#075E54] text-[#075E54] hover:bg-[#075E54] hover:text-white"
                  : "border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}

      <form onSubmit={submit} className="flex gap-2 border-t border-gray-200 p-3">
        <label htmlFor={`demo-input-${scenario.theme}`} className="sr-only">
          Type a message to the demo chatbot
        </label>
        <input
          id={`demo-input-${scenario.theme}`}
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={80}
          autoComplete="off"
          placeholder={step?.input?.placeholder ?? "Type a message, e.g. prices"}
          className="min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
        />
        <button
          type="submit"
          className={`rounded-full px-4 py-2 text-sm font-medium text-white ${
            isWhatsApp ? "bg-[#075E54]" : "bg-gray-900"
          }`}
        >
          Send
        </button>
      </form>
      <p className="border-t border-gray-200 bg-gray-50 px-4 py-2 text-center text-[11px] text-gray-500">
        Demo only: a scripted example business. No real booking is made and
        nothing you type is sent or stored.
      </p>
    </div>
  );
}

export default DemoChat;
