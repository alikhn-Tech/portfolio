"use client";

import React from "react";
import { fill, hasWord, OFF_TOPIC, type DemoScenario, type Step } from "./demo-chat";

/**
 * A spoken phone-call demo of an AI receptionist, run entirely in the browser
 * for free. The receptionist talks with the browser's built-in voice and the
 * caller answers out loud through the browser's speech recognition. The
 * conversation follows a fixed script with clear boundaries; this site sends
 * nothing anywhere and stores nothing.
 */

type Line = { from: "agent" | "caller" | "note"; text: string; note?: string };
type Status = "idle" | "ringing" | "live" | "ended";
type Phase = "speaking" | "listening" | "waiting";

// Minimal typings for the Web Speech API (not in every TypeScript DOM lib).
type RecognitionResult = { isFinal: boolean; 0: { transcript: string } };
type RecognitionEvent = { resultIndex: number; results: ArrayLike<RecognitionResult> };
type Recognition = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type RecognitionCtor = new () => Recognition;

function getRecognition(): RecognitionCtor | null {
  if (typeof window === "undefined") {
    return null;
  }
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

/** An English voice, preferring British English and on-device voices. */
function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return null;
  }
  const english = window.speechSynthesis
    .getVoices()
    .filter((voice) => voice.lang.toLowerCase().startsWith("en"));
  const rank = (voice: SpeechSynthesisVoice) =>
    (voice.lang === "en-GB" ? 2 : 0) + (voice.localService ? 1 : 0);
  return [...english].sort((a, b) => rank(b) - rank(a))[0] ?? null;
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

/** "my name is sam khan" → "Sam". */
function extractName(text: string) {
  const cleaned = text
    .toLowerCase()
    .replace(/^(hi|hello|yes|yeah|sure|ok|okay)[,.!\s]+/, "")
    .replace(/^(my name is|my name's|name's|name is|it's|it is|i'm|i am|this is|call me)\s+/, "")
    .replace(/[^\p{L}\s'-]/gu, "")
    .trim()
    .split(/\s+/)[0];
  if (!cleaned) {
    return "";
  }
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1, 20);
}

export function DemoCall({ scenario }: { scenario: DemoScenario }) {
  const [status, setStatus] = React.useState<Status>("idle");
  const [phase, setPhase] = React.useState<Phase>("speaking");
  const [lines, setLines] = React.useState<Line[]>([]);
  const [interim, setInterim] = React.useState("");
  const [stepId, setStepId] = React.useState("start");
  const [muted, setMuted] = React.useState(false);
  const [typeMode, setTypeMode] = React.useState(false);
  const [notice, setNotice] = React.useState("");
  const [text, setText] = React.useState("");
  const [seconds, setSeconds] = React.useState(0);

  const token = React.useRef(0);
  const timers = React.useRef<number[]>([]);
  const recognition = React.useRef<Recognition | null>(null);
  const stepRef = React.useRef("start");
  const dataRef = React.useRef<Record<string, string>>({});
  const mutedRef = React.useRef(false);
  const typeRef = React.useRef(false);
  const logRef = React.useRef<HTMLDivElement>(null);
  const handleRef = React.useRef<(heard: string) => void>(() => {});

  const stopListening = React.useCallback(() => {
    const rec = recognition.current;
    recognition.current = null;
    if (rec) {
      rec.onresult = null;
      rec.onerror = null;
      rec.onend = null;
      rec.abort();
    }
    setInterim("");
  }, []);

  const stopAll = React.useCallback(() => {
    token.current += 1;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
    stopListening();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }, [stopListening]);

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
  }, [lines, interim]);

  /** Listen for one spoken answer. */
  const listen = React.useCallback(() => {
    if (mutedRef.current || typeRef.current) {
      setPhase("waiting");
      return;
    }
    const Ctor = getRecognition();
    if (!Ctor) {
      typeRef.current = true;
      setTypeMode(true);
      setPhase("waiting");
      return;
    }
    stopListening();
    const rec = new Ctor();
    rec.lang = "en-GB";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    let heard = false;
    rec.onresult = (event) => {
      let partial = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i];
        if (result.isFinal) {
          heard = true;
          stopListening();
          handleRef.current(result[0].transcript);
          return;
        }
        partial += result[0].transcript;
      }
      setInterim(partial);
    };
    rec.onerror = (event) => {
      if (event.error === "not-allowed" || event.error === "service-not-allowed" || event.error === "audio-capture") {
        typeRef.current = true;
        setTypeMode(true);
        setNotice("Microphone not available, so you can type your answers instead.");
      } else if (event.error === "no-speech") {
        setNotice("I didn't hear anything. Tap the microphone and speak.");
      }
    };
    rec.onend = () => {
      if (!heard && recognition.current === rec) {
        recognition.current = null;
        setInterim("");
        setPhase("waiting");
      }
    };
    recognition.current = rec;
    setNotice("");
    setPhase("listening");
    try {
      rec.start();
    } catch {
      setPhase("waiting");
    }
  }, [stopListening]);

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
    const readMs = Math.max(1400, line.length * 62);
    const voice = pickVoice();
    if (voice) {
      const utterance = new SpeechSynthesisUtterance(line);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.onend = finish;
      utterance.onerror = finish;
      window.speechSynthesis.speak(utterance);
      timers.current.push(window.setTimeout(finish, readMs * 2 + 2000));
    } else {
      timers.current.push(window.setTimeout(finish, readMs));
    }
  }, []);

  /** Speak `say` lines, then either listen, show a note, or hang up. */
  const speak = React.useCallback(
    (sayLines: string[], step: Step, nextData: Record<string, string>) => {
      const mine = token.current;
      stopListening();
      setPhase("speaking");
      const next = (index: number) => {
        if (mine !== token.current) {
          return;
        }
        if (index >= sayLines.length) {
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
              }, 900),
            );
          }
          if (!step.options && !step.input) {
            // Goodbye: hang up like a real call.
            timers.current.push(
              window.setTimeout(() => {
                if (mine === token.current) {
                  stopAll();
                  setStatus("ended");
                }
              }, 1500),
            );
            return;
          }
          listen();
          return;
        }
        setLines((list) => [...list, { from: "agent", text: sayLines[index] }]);
        say(sayLines[index], mine, () => next(index + 1));
      };
      timers.current.push(window.setTimeout(() => next(0), 450));
    },
    [listen, say, stopAll, stopListening],
  );

  const goTo = React.useCallback(
    (id: string, nextData: Record<string, string>) => {
      const key = id in scenario.steps ? id : "fallback";
      const step = scenario.steps[key];
      stepRef.current = key;
      setStepId(key);
      speak(
        step.say.map((line) => fill(line, nextData)),
        step,
        nextData,
      );
    },
    [scenario, speak],
  );

  /** Say a short line, then repeat the current question. */
  const reprompt = React.useCallback(
    (prefix: string) => {
      const step = scenario.steps[stepRef.current];
      const question = step.say[step.say.length - 1];
      speak([prefix, fill(question, dataRef.current)], step, dataRef.current);
    },
    [scenario, speak],
  );

  const handle = React.useCallback(
    (heard: string) => {
      const value = heard.trim().slice(0, 120);
      if (!value) {
        return;
      }
      setLines((list) => [...list, { from: "caller", text: value }]);
      const step = scenario.steps[stepRef.current];
      const lower = value.toLowerCase();

      if (step.input) {
        const name = extractName(value);
        if (!name || OFF_TOPIC.some((word) => hasWord(lower, word))) {
          reprompt("Sorry, I just need your first name.");
          return;
        }
        const nextData = { ...dataRef.current, [step.input.key]: name };
        dataRef.current = nextData;
        goTo(step.input.next, nextData);
        return;
      }
      if (OFF_TOPIC.some((word) => hasWord(lower, word))) {
        reprompt(
          `Sorry, I can only help with ${scenario.business}: lessons, prices, bookings and messages.`,
        );
        return;
      }
      const option = step.options?.find((candidate) =>
        (candidate.match ?? [candidate.label.toLowerCase()]).some((word) => hasWord(lower, word)),
      );
      if (option) {
        const nextData = { ...dataRef.current, ...option.set };
        dataRef.current = nextData;
        goTo(option.next, nextData);
        return;
      }
      const match = scenario.keywords.find(({ words }) =>
        words.some((word) => hasWord(lower, word)),
      );
      if (match) {
        goTo(match.next, dataRef.current);
        return;
      }
      reprompt("Sorry, I didn't quite catch that.");
    },
    [scenario, goTo, reprompt],
  );

  React.useEffect(() => {
    handleRef.current = handle;
  }, [handle]);

  const startCall = () => {
    stopAll();
    setLines([]);
    dataRef.current = {};
    setText("");
    setNotice("");
    setSeconds(0);
    setStatus("ringing");
    const mine = token.current;
    timers.current.push(
      window.setTimeout(() => {
        if (mine === token.current) {
          setStatus("live");
          goTo("start", {});
        }
      }, 1600),
    );
  };

  const endCall = () => {
    stopAll();
    setStatus("ended");
  };

  const toggleMute = () => {
    mutedRef.current = !mutedRef.current;
    setMuted(mutedRef.current);
    if (mutedRef.current) {
      stopListening();
      setPhase((current) => (current === "listening" ? "waiting" : current));
    } else if (phase === "waiting") {
      listen();
    }
  };

  const tapMic = () => {
    if (phase === "listening") {
      stopListening();
      setPhase("waiting");
    } else if (phase === "waiting") {
      if (mutedRef.current) {
        mutedRef.current = false;
        setMuted(false);
      }
      listen();
    }
  };

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (phase === "speaking" || !text.trim()) {
      return;
    }
    const value = text;
    setText("");
    handle(value);
  };

  const live = status === "live";
  const step = scenario.steps[stepId];
  const endLabel = step?.endLabel ?? "Call ended";
  const hint = step?.input
    ? "Say your first name"
    : step?.options
      ? `Try saying: ${step.options
          .slice(0, 3)
          .map((option) => `“${option.label}”`)
          .join(" · ")}`
      : "";

  let statusText: string = scenario.subtitle;
  if (status === "ringing") statusText = "Calling…";
  if (status === "ended") statusText = endLabel;
  if (live) {
    const what =
      phase === "speaking"
        ? "Speaking"
        : phase === "listening"
          ? "Listening…"
          : muted
            ? "You're muted"
            : typeMode
              ? "Your turn"
              : "Tap the mic to talk";
    statusText = `${what} · ${formatTime(seconds)}`;
  }

  return (
    <div className="mx-auto w-full max-w-md overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-gray-900 to-black text-white shadow-2xl">
      <div className="flex flex-col items-center px-6 pb-4 pt-6 text-center">
        <span aria-hidden="true" className="relative mb-3 flex h-16 w-16 items-center justify-center">
          {live && phase !== "waiting" ? (
            <span
              className={`absolute inset-0 animate-ping rounded-full motion-reduce:animate-none ${
                phase === "listening" ? "bg-green-400/30" : "bg-indigo-400/30"
              }`}
            />
          ) : null}
          <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500/20 text-2xl font-semibold text-indigo-200 ring-4 ring-indigo-500/20">
            {scenario.business.charAt(0)}
          </span>
        </span>
        <p className="text-lg font-semibold">{scenario.business}</p>
        <p className="text-sm text-gray-400" aria-live="polite">
          {statusText}
        </p>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-live="polite"
        aria-label="Call transcript"
        className="flex h-[290px] flex-col gap-2 overflow-y-auto border-y border-white/10 bg-black/30 px-4 py-4"
      >
        {status === "idle" ? (
          <div className="m-auto max-w-xs text-center text-sm leading-relaxed text-gray-400">
            Turn your sound on and press <strong className="text-white">Call</strong>.
            The AI receptionist answers out loud, and you reply with your
            voice, just like a phone call. Your browser will ask to use your
            microphone.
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
        {interim ? (
          <div className="max-w-[88%] self-end rounded-2xl bg-indigo-500/40 px-3 py-2 text-sm italic text-white/80">
            {interim}…
          </div>
        ) : null}
        {status === "ended" ? (
          <p className="mt-2 self-center text-xs text-gray-400">{endLabel} · {formatTime(seconds)}</p>
        ) : null}
      </div>

      {live ? (
        <div className="min-h-[3.5rem] px-5 pt-3 text-center text-xs text-gray-400" aria-live="polite">
          {notice || (phase !== "speaking" ? hint : "")}
          {typeMode && phase !== "speaking" ? (
            <form onSubmit={submit} className="mt-2 flex gap-2">
              <label htmlFor="demo-call-input" className="sr-only">
                Type your answer to the AI receptionist
              </label>
              <input
                id="demo-call-input"
                value={text}
                onChange={(event) => setText(event.target.value)}
                maxLength={80}
                autoComplete="off"
                placeholder={step?.input ? "Your first name" : "Type your answer"}
                className="min-w-0 flex-1 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-gray-500 focus:border-white/60 focus:outline-none"
              />
              <button type="submit" className="rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-900">
                Send
              </button>
            </form>
          ) : null}
        </div>
      ) : null}

      <div className="flex items-center justify-center gap-6 px-6 py-5">
        {live || status === "ringing" ? (
          <>
            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={muted}
              aria-label={muted ? "Unmute microphone" : "Mute microphone"}
              className={`flex h-12 w-12 items-center justify-center rounded-full text-[11px] font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-white ${
                muted ? "bg-white text-gray-900" : "bg-white/10 hover:bg-white/20"
              }`}
            >
              {muted ? "Unmute" : "Mute"}
            </button>
            {!typeMode ? (
              <button
                type="button"
                onClick={tapMic}
                disabled={!live || phase === "speaking"}
                aria-label={phase === "listening" ? "Stop listening" : "Tap to talk"}
                className={`flex h-14 w-14 items-center justify-center rounded-full transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-white disabled:opacity-40 ${
                  phase === "listening" ? "bg-green-500 text-white" : "bg-white text-gray-900"
                }`}
              >
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-6 w-6">
                  <path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 1 0-6 0v6a3 3 0 0 0 3 3Zm5-3a1 1 0 1 1 2 0 7 7 0 0 1-6 6.93V21a1 1 0 1 1-2 0v-2.07A7 7 0 0 1 5 12a1 1 0 1 1 2 0 5 5 0 0 0 10 0Z" />
                </svg>
              </button>
            ) : null}
            <button
              type="button"
              onClick={endCall}
              aria-label="End call"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 hover:bg-red-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-6 w-6 rotate-[135deg]">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />
              </svg>
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={startCall}
            aria-label={`Call ${scenario.business}`}
            className="flex h-14 items-center justify-center gap-2 rounded-full bg-green-500 px-10 text-sm font-semibold text-white shadow-lg shadow-green-500/30 hover:bg-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
              <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z" />
            </svg>
            Call
          </button>
        )}
      </div>
    </div>
  );
}

export default DemoCall;
