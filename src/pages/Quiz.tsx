import { useEffect, useRef, useState } from "react";
import { QUIZ_CONTENT } from "../content";
import { fillResultMessage, formatResults, scoreQuiz, type Answer } from "../lib/quiz";
import NextButton from "../components/NextButton";
import PageHeader from "../components/PageHeader";

export default function Quiz() {
  const facts = QUIZ_CONTENT.facts;
  const [answers, setAnswers] = useState<Answer[]>(() => facts.map(() => null));
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [fallbackText, setFallbackText] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const score = scoreQuiz(answers);
  const unanswered = answers.filter((a) => a === null).length;

  useEffect(() => {
    if (submitted) resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [submitted]);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const toggle = (i: number, value: Exclude<Answer, null>) => {
    setAnswers((prev) => prev.map((a, idx) => (idx === i ? (a === value ? null : value) : a)));
  };

  const copyResults = async () => {
    const text = formatResults(facts, answers, note);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(ta);
      if (ok) setCopied(true);
      else setFallbackText(text);
    }
  };

  const toggleBtn = (selected: boolean, kind: "right" | "wrong") =>
    `min-h-11 rounded-full px-5 text-sm font-semibold transition-colors ${
      selected
        ? kind === "right"
          ? "bg-sage text-ink"
          : "bg-sky text-ink"
        : "border border-silver/60 text-cream hover:border-sage hover:text-sage"
    }`;

  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8">
      <PageHeader title={QUIZ_CONTENT.title} subtitle={QUIZ_CONTENT.subtitle} />

      <form
        className="mt-12 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
      >
        {facts.map((fact, i) => (
          <fieldset
            key={i}
            className="rounded-2xl border border-silver/50 bg-card p-5 shadow-lg shadow-black/30"
          >
            <legend className="float-left w-full text-base text-cream md:text-lg">{fact}</legend>
            <div
              role="radiogroup"
              aria-label={fact}
              className="mt-4 flex clear-both justify-end gap-3"
            >
              <button
                type="button"
                aria-pressed={answers[i] === "right"}
                onClick={() => toggle(i, "right")}
                className={toggleBtn(answers[i] === "right", "right")}
              >
                Right ✅
              </button>
              <button
                type="button"
                aria-pressed={answers[i] === "wrong"}
                onClick={() => toggle(i, "wrong")}
                className={toggleBtn(answers[i] === "wrong", "wrong")}
              >
                Wrong ❌
              </button>
            </div>
          </fieldset>
        ))}

        <div>
          <label htmlFor="quiz-note" className="mb-2 block text-sm font-medium text-muted">
            {QUIZ_CONTENT.noteLabel}
          </label>
          <textarea
            id="quiz-note"
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={QUIZ_CONTENT.notePlaceholder}
            className="w-full rounded-xl border border-silver/50 bg-card px-4 py-3 text-base text-cream placeholder:text-muted focus:border-sky focus:outline-none"
          />
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="submit"
            className="inline-flex min-h-12 items-center rounded-full bg-sky px-8 text-base font-semibold text-ink shadow-lg shadow-black/40 transition-all hover:-translate-y-0.5 hover:bg-sage"
          >
            {QUIZ_CONTENT.submitButtonText}
          </button>
        </div>
      </form>

      {submitted && (
        <div
          ref={resultsRef}
          aria-live="polite"
          className="pop-in mt-10 scroll-mt-24 rounded-2xl border border-silver/60 bg-card p-6 text-center shadow-xl shadow-black/40 md:p-8"
        >
          <p className="font-display text-4xl font-bold text-cream">
            {score} / {facts.length} Right
          </p>
          <p className="mt-2 text-muted">
            {fillResultMessage(QUIZ_CONTENT.resultMessage, score, facts.length)}
            {unanswered > 0 && (
              <span className="block text-sm">({unanswered} unanswered)</span>
            )}
          </p>

          <ul className="mx-auto mt-6 max-w-xl space-y-2 text-left">
            {facts.map((fact, i) => (
              <li key={i} className="flex items-baseline gap-2 text-sm text-cream/90">
                <span aria-hidden="true">
                  {answers[i] === "right" ? "✅" : answers[i] === "wrong" ? "❌" : "—"}
                </span>
                <span>{fact}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={copyResults}
            className="mt-8 inline-flex min-h-12 items-center rounded-full bg-sage px-8 text-base font-semibold text-ink shadow-lg shadow-black/40 transition-all hover:-translate-y-0.5 hover:bg-sky"
          >
            {copied ? QUIZ_CONTENT.copiedText : QUIZ_CONTENT.copyButtonText}
          </button>

          {fallbackText && (
            <div className="mt-6 text-left">
              <label htmlFor="quiz-fallback" className="mb-2 block text-sm text-muted">
                Copy your results manually:
              </label>
              <textarea
                id="quiz-fallback"
                readOnly
                value={fallbackText}
                rows={8}
                onFocus={(e) => e.target.select()}
                className="w-full rounded-xl border border-silver/50 bg-night px-4 py-3 text-sm text-cream"
              />
            </div>
          )}
        </div>
      )}

      <NextButton to="/letter" />
    </div>
  );
}
