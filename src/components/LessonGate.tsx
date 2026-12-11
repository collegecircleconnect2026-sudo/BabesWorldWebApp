"use client";

import { useRef, useState } from "react";

import LessonViewer from "@/components/LessonViewer";
import type { Lesson } from "@/data/lessons";
import { DEMO_KEY, formatKey, useMemberAccess } from "@/lib/memberAccess";

type LessonGateProps = {
  lesson: Lesson;
  /** Passed in when shown inside a pop-up, so we can show a close button. */
  onClose?: () => void;
};

/**
 * Shows the lesson to members. Everyone else sees what the lesson covers and
 * a box to type their access key — once it works, the lesson opens right
 * away and every other lesson on the site unlocks too.
 */
export default function LessonGate({ lesson, onClose }: LessonGateProps) {
  const { unlocked, unlock } = useMemberAccess();
  const [key, setKey] = useState("");
  const [error, setError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (unlocked) return <LessonViewer lesson={lesson} onClose={onClose} />;

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!unlock(key)) {
      setError(true);
      inputRef.current?.focus();
    }
  }

  const inputId = `gate-key-${lesson.id}`;
  const helpId = `gate-help-${lesson.id}`;

  return (
    <div aria-label={`${lesson.title} lesson (locked)`}>
      <div className="flex items-start justify-between gap-4 border-b border-cream-deep px-5 py-4 sm:px-7">
        <div>
          <h2 className="font-display text-2xl leading-tight font-bold text-navy sm:text-3xl">
            {lesson.title}
          </h2>
          <p className="mt-1 text-sm text-ink-soft">{lesson.subtitle}</p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full bg-cream-deep px-4 py-3 text-sm font-bold text-ink transition hover:bg-gold/30"
          >
            Close
            <span className="sr-only"> lesson</span>
          </button>
        )}
      </div>

      <div className="px-5 py-6 sm:px-7 sm:py-8">
        {/* Peek at the first slide, blurred, behind a lock. */}
        <div className="relative overflow-hidden rounded-3xl bg-cream-deep">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lesson.slides[0]?.image.src}
            alt=""
            className="aspect-4/3 w-full scale-105 object-cover opacity-70 blur-[6px]"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-navy/35 p-4 text-center text-white">
            <span
              aria-hidden="true"
              className="flex size-16 items-center justify-center rounded-full bg-white/95 text-3xl shadow-lg"
            >
              🔒
            </span>
            <p className="font-display text-xl font-bold drop-shadow sm:text-2xl">
              Members-only lesson
            </p>
            <p className="text-sm font-bold drop-shadow">
              {lesson.slides.length} slides · read-aloud · {lesson.quiz.length}
              -question quiz
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6">
          <label htmlFor={inputId} className="block font-bold text-ink">
            Enter your access key to unlock
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              autoComplete="off"
              autoCapitalize="characters"
              spellCheck={false}
              placeholder="XXXX-XXXX-XXXX"
              value={key}
              onChange={(event) => {
                setKey(formatKey(event.target.value));
                setError(false);
              }}
              aria-invalid={error}
              aria-describedby={helpId}
              className="block min-h-14 w-full min-w-0 flex-1 rounded-2xl border-2 border-ink/15 bg-cream/50 px-4 py-3 font-mono text-lg tracking-[0.12em] text-ink transition placeholder:text-ink/30 focus:border-navy focus:bg-white focus:outline-none aria-invalid:border-crimson"
            />
            <button
              type="submit"
              className="inline-flex min-h-14 shrink-0 items-center justify-center rounded-full bg-crimson px-7 py-3 text-lg font-bold text-white shadow-md transition duration-200 hover:-translate-y-px hover:bg-crimson-deep hover:shadow-lg"
            >
              Unlock
            </button>
          </div>
          <p
            id={helpId}
            aria-live="polite"
            className={`mt-2 text-sm ${error ? "font-bold text-crimson" : "text-ink-soft"}`}
          >
            {error
              ? key
                ? "We couldn't find that key. Check the letters and try again."
                : "Please type your access key."
              : "Your key is on the welcome letter from your school or BABES program."}
          </p>
        </form>

        <div className="mt-5 rounded-2xl bg-gold/15 px-4 py-3 text-sm leading-relaxed">
          <span className="font-bold">Demo:</span>{" "}
          <span className="text-ink-soft">use the key </span>
          <button
            type="button"
            onClick={() => {
              setKey(DEMO_KEY);
              setError(false);
              inputRef.current?.focus();
            }}
            className="rounded font-mono font-bold text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy"
          >
            {DEMO_KEY}
          </button>
          <span className="text-ink-soft"> · </span>
          <a
            href="/access"
            className="font-bold text-navy underline decoration-navy/30 underline-offset-2 hover:decoration-navy"
          >
            How member access works
          </a>
        </div>
      </div>
    </div>
  );
}
