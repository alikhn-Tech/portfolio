"use client";

import React from "react";
import { fill, hasWord, OFF_TOPIC, type DemoScenario } from "./demo-chat";

/**
 * A scripted phone-call demo of an AI receptionist. It runs entirely in the
 * browser: the receptionist's lines are spoken with the browser's own
 * on-device voices (only voices that run locally are used), and nothing the
 * visitor types or says is sent anywhere. No microphone is used.
 */

type Line = { from: "agent" | "caller" | "note"; text: string; note?: string };
type Status = "idle" | "ringing" | "live" | "ended";

const START = "start";
const FALLBACK = "fallback";
const OFF_TOPIC_STEP = "offtopic";

/** A local (on-device) English voice, preferring British English. */
function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return null;
  }
  const local = window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.localService && voice.lang.toLowerCase().startsWith("en"));
  return (
    local.find((voice) => voice.lang === "en-GB") ??
    local.find((voice) => voice.lang === "en-US") ??
    local[0] ??
    null
  );
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export function DemoCall({ scenario }: { scenario: DemoScenario }) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [lines, setLines] = React.useState<Line[]>([]);
  const [stepId, setStepId] = React.useState(START);
  const [speaking, setSpeaking] = React.useState(false);
  const [data, setData] = React.useState<Record<string, string>>({});
  const [text, setText] = React.useState("");
  const [muted, setMuted] = React.useState(false);
  const [seconds, setSeconds] = React.useState(0);
  const token = React.useRef(0);
  const timers = React.useRef<number[]>([]);
  const mutedRef = React.useRef(false);
  const logRef = React.useRef<HTMLDivElement>(null);

  const stopAll = React.useCallback(() => {
    token.current += 1;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  React.useEffect(() => stopAll, [stopAll]);

  // Some browsers load their voice list late; ask early so it is ready.
  React.useEffect(() => {
    if (!("speechSynthesis" in window)) {
      return;
    }
    const load = () => window.speechSynthesis.getVoices();
    load();
    window.speechSynthesis.addEventListener("voiceschanged", load);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", load);
  }, []);

  React.useEffect(() => {
    if (status !== "live") {
      return;
    }
    const id = window.setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [status]);

  React.useEffect(() => {
    const log = logRef.current;
    if (log) {
      log.scrollTop = log.scrollHeight;
    }
  }, [lines, speaking]);

  /** Speak one line, then call `done`. Falls back to a timer without audio. */
  const say = React.useCallback((line: string, mine: number, done: () => void) => {
    let finished = false;
    const finish = () => {
      if (finished || mine !== token.current) {
        return;
      }
      finished = true;
      done();
    };
    // Reading time without audio, and a safety net if the voice never ends.
    const readMs = Math.max(1400, line.length * 62);
    const voice = !mutedRef.current ? pickVoice() : null;
    if (voice) {
      const utterance = new SpeechSynthesisUtterance(line);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = 1;
      utterance.onend = finish;
      utterance.onerror = finish;
      window.speechSynthesis.speak(utterance);
      timers.current.push(window.setTimeout(finish, readMs * 2 + 2000));
    } else {
      timers.current.push(window.setTimeout(finish, readMs));
    }
  }, []);

  const goTo = React.useCallback(
    (id: string, nextData: Record<string, string>) => {
      const key = id in scenario.steps ? id : FALLBACK;
      const step = scenario.steps[key];
      const mine = token.current;
      setStepId(key);
      setSpeaking(true);
      const queue = step.say.map((line) => fill(line, nextData));
      const next = (index: number) => {
        if (mine !== token.current) {
          return;
        }
        if (index >= queue.length) {
          setSpeaking(false);
          if (step.later) {
            const later = step.later;
            timers.current.push(
              window.setTimeout(() => {
                if (mine === token.current) {
                  setLines((list) => [
                    ...list,
                    { from: "note", text: fill(later.say, nextData), note: later.note },
                  ]);
                }
              }, 1200),
            );
          }
          return;
        }
        setLines((list) => [...list, { from: "agent", text: queue[index] }]);
        say(queue[index], mine, () => next(index + 1));
      };
      // A short pause, as if the receptionist is listening.
      timers.current.push(window.setTimeout(() => next(0), 500));
    },
    [scenario, say],
  );

  const startCall = () => {
    stopAll();
    setLines([]);
    setData({});
    setText("");
    setSeconds(0);
    setStatus("ringing");
    const mine = token.current;
    timers.current.push(
      window.setTimeout(() => {
        if (mine !== token.current) {
          return;
        }
        setStatus("live");
        goTo(START, {});
      }, 1500),
    );
  };

  const endCall = () => {
    stopAll();
    setSpeaking(false);
    setStatus("ended");
  };

  const toggleMute = () => {
    mutedRef.current = !mutedRef.current;
    setMuted(mutedRef.current);
    if (mutedRef.current && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  };

  const step = scenario.steps[stepId];

  const choose = (label: string, next: string, set?: Record<string, string>) => {
    if (speaking || status !== "live") {
      return;
    }
    const nextData = { ...data, ...set };
    setData(nextData);
    setLines((list) => [...list, { from: "caller", text: label }]);
    goTo(next, nextData);
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const value = text.trim().slice(0, 80);
    if (!value || speaking || status !== "live") {
      return;
    }
    setText("");
    setLines((list) => [...list, { from: "caller", text: value }]);

    if (step?.input) {
      const clean = value.replace(/[^\p{L} '-]/gu, "").trim().slice(0, 30) || "there";
      const nextData = { ...data, [step.input.key]: clean };
      setData(nextData);
      goTo(step.input.next, nextData);
      return;
    }
    const lower = value.toLowerCase();
    if (OFF_TOPIC.some((word) => hasWord(lower, word))) {
      goTo(OFF_TOPIC_STEP in scenario.steps ? OFF_TOPIC_STEP : FALLBACK, data);
      return;
    }
    const match = scenario.keywords.find(({ words }) =>
      words.some((word) => hasWord(lower, word)),
    );
    goTo(match ? match.next : FALLBACK, data);
  };

  const live = status === "live";

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-gray-900 to-black text-white shadow-2xl">
      <div className="flex flex-col items-center px-6 pb-4 pt-6 text-center">
        <span
          aria-hidden="true"
          className={`mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500/20 text-2xl font-semibold text-indigo-200 ring-4 ring-indigo-500/20 ${
            speaking ? "animate-pulse motion-reduce:animate-none" : ""
          }`}
        >
          {scenario.business.charAt(0)}
        </span>
        <p className="text-lg font-semibold">{scenario.business}</p>
        <p className="text-sm text-gray-400" aria-live="polite">
          {status === "idle" && scenario.subtitle}
          {status === "ringing" && "Calling…"}
          {live && (speaking ? `AI receptionist speaking · ${formatTime(seconds)}` : `Your turn · ${formatTime(seconds)}`)}
          {status === "ended" && "Call ended"}
        </p>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Demo call transcript"
        className="flex h-[300px] flex-col gap-2 overflow-y-auto border-y border-white/10 bg-black/30 px-4 py-4"
      >
        {status === "idle" ? (
          <div className="m-auto max-w-xs text-center text-sm text-gray-400">
            Press <strong className="text-white">Call</strong> to ring an example
            driving school. The AI receptionist answers out loud; you reply by
            tapping or typing. Turn your sound on.
          </div>
        ) : null}
        {lines.map((line, index) =>
          line.from === "note" ? (
            <div
              key={index}
              className="self-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-xs text-emerald-100"
            >
              <span className="mb-1 block font-semibold uppercase tracking-wide text-emerald-300">
                {line.note}
              </span>
              {line.text}
            </div>
          ) : (
            <div
              key={index}
              className={`max-w-[88%] rounded-2xl px-3 py-2 text-sm ${
                line.from === "agent"
                  ? "self-start bg-white/10 text-gray-100"
                  : "self-end bg-indigo-500 text-white"
              }`}
            >
              <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-wide opacity-60">
                {line.from === "agent" ? "AI receptionist" : "You"}
              </span>
              {line.text}
            </div>
          ),
        )}
      </div>

      {live && step?.options && !speaking ? (
        <div className="flex flex-wrap justify-center gap-2 px-4 pt-3">
          {step.options.map((option) => (
            <button
              key={option.label}
              type="button"
              onClick={() => choose(option.label, option.next, option.set)}
              className="rounded-full border border-white/25 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white hover:text-gray-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}

      {live ? (
        <form onSubmit={submit} className="flex gap-2 px-4 pt-3">
          <label htmlFor="demo-call-input" className="sr-only">
            Type what you would say to the AI receptionist
          </label>
          <input
            id="demo-call-input"
            value={text}
            onChange={(event) => setText(event.target.value)}
            maxLength={80}
            autoComplete="off"
            placeholder={step?.input?.placeholder ?? "Or type what you'd say"}
            className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:border-white/60 focus:outline-none"
          />
          <button type="submit" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-900">
            Say
          </button>
        </form>
      ) : null}

      <div className="flex items-center justify-center gap-6 px-6 py-5">
        {live || status === "ringing" ? (
          <>
            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={muted}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-xs font-medium hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              {muted ? "Unmute" : "Mute"}
            </button>
            <button
              type="button"
              onClick={endCall}
              className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-sm font-semibold hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              End
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={startCall}
            className="flex h-14 items-center justify-center gap-2 rounded-full bg-green-500 px-8 text-sm font-semibold text-white shadow-lg shadow-green-500/30 hover:bg-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />
            </svg>
            {status === "ended" ? "Call again" : "Call"}
          </button>
        )}
      </div>
      <p className="border-t border-white/10 px-4 py-2 text-center text-[11px] text-gray-500">
        Demo only: a scripted example business, spoken by your browser&apos;s
        built-in voice. No real call is made and nothing is sent or stored.
      </p>
    </div>
  );
}

export default DemoCall;
