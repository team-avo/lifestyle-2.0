"use client";

import { useEffect, useRef, useState } from "react";
import { checkLead, postLead } from "@/lib/lead-client";

export type TickResult = {
  label: string;
  band: string;
  tally: string;
  body: string;
  next: string[];
  disclaimer: string;
  /** Sent with the visitor's name and email. Individual answers never are. */
  leadScore: string;
};

type Props = {
  questions: { text: string; why?: string }[];
  /** Read out with each group of choices: "Question 1", "Signal 1". */
  noun: string;
  choices: { label: string; value: string }[];
  storageKey: string;
  anchorId: string;
  submitLabel: string;
  gateTitle: string;
  formName: string;
  getResult: (answers: string[]) => TickResult;
};

/**
 * The quiz used by "Are You Carrying Too Much?" and "When to Stage an
 * Intervention". Flow, wording and saved-answer format match the live tools:
 * answer everything, give a name and email, see the result on the page.
 */
export function TickQuiz({
  questions,
  noun,
  choices,
  storageKey,
  anchorId,
  submitLabel,
  gateTitle,
  formName,
  getResult,
}: Props) {
  const total = questions.length;
  const [answers, setAnswers] = useState<(string | null)[]>(() => Array(total).fill(null));
  const [canSave, setCanSave] = useState(true);
  const [stage, setStage] = useState<"questions" | "gate" | "result">("questions");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (Array.isArray(saved) && saved.length === total) {
        setAnswers(saved.map((v) => (v === null ? null : String(v))));
      }
    } catch {
      setCanSave(false);
    }
  }, [storageKey, total]);

  useEffect(() => {
    if (stage === "questions") return;
    panel.current?.focus();
    panel.current?.scrollIntoView({ block: "start" });
  }, [stage]);

  function choose(i: number, value: string) {
    // Functional update: quick clicks must not overwrite each other.
    setAnswers((prev) => {
      const next = prev.map((a, j) => (j === i ? value : a));
      try {
        localStorage.setItem(storageKey, JSON.stringify(next.map((a) => (a && /^\d+$/.test(a) ? Number(a) : a))));
      } catch {
        setCanSave(false);
      }
      return next;
    });
  }

  async function submit(e: React.FormEvent<HTMLFormElement>, result: TickResult) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const lead = { firstName: get("first_name"), email: get("email"), phone: get("phone"), formName, score: result.leadScore };
    const problem = checkLead(lead);
    setError(problem ?? "");
    if (problem) return;
    setSending(true);
    // As on the live site, the result is shown even if the lead could not be sent.
    await postLead(lead);
    setSending(false);
    setStage("result");
  }

  function reset() {
    if (!window.confirm("Clear your answers and start again?")) return;
    try {
      localStorage.removeItem(storageKey);
    } catch {}
    setAnswers(Array(total).fill(null));
    setStage("questions");
    document.getElementById(anchorId)?.scrollIntoView({ block: "start" });
  }

  const done = answers.filter((a) => a !== null).length;
  const result = done === total ? getResult(answers as string[]) : null;

  return (
    <>
      <div className="qlist">
        {questions.map((q, i) => (
          <div key={i} className="q">
            <div className="qhead">
              <div className="num">{i + 1}</div>
              {q.why ? (
                <div>
                  <div className="qtext">{q.text}</div>
                  <p className="why">{q.why}</p>
                </div>
              ) : (
                <div className="qtext">{q.text}</div>
              )}
            </div>
            <div className={choices.length === 3 ? "opts three" : "opts"} role="group" aria-label={`${noun} ${i + 1}`}>
              {choices.map((c) => (
                <label key={c.value} className="opt">
                  <input
                    type="radio"
                    name={`q${i + 1}`}
                    value={c.value}
                    checked={answers[i] === c.value}
                    onChange={() => choose(i, c.value)}
                  />
                  <span>{c.label}</span>
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="progress noprint">
        <div className="bar">
          <i style={{ width: `${Math.round((done / total) * 100)}%` }} />
        </div>
        <button type="button" className="btn pale" disabled={!result} onClick={() => setStage("gate")}>
          {submitLabel}
        </button>
        <div className="count" aria-live="polite">
          {done} of {total} answered
        </div>
        <div className="savenote">
          {canSave
            ? "Your answers save on this device only."
            : "Saving is unavailable in this browser, so print your result before closing the page."}
        </div>
      </div>

      {/* The id is used by the print styles, which print only the result. */}
      <div id="resultsWrap" hidden={!result || stage === "questions"}>
        {result && stage === "gate" && (
          <div className="results gate" tabIndex={-1} ref={panel}>
            <div className="slabel">One step left</div>
            <p className="band">{gateTitle}</p>
            <p>
              Enter your details and I will show your result right here on this page. Your answers stay in your browser;
              your name and email come to me so I can follow up if you would like.
            </p>
            <form noValidate onSubmit={(e) => submit(e, result)}>
              <div className="field">
                <label htmlFor="lfName">First name</label>
                <input id="lfName" name="first_name" type="text" autoComplete="given-name" />
              </div>
              <div className="field">
                <label htmlFor="lfEmail">Email</label>
                <input id="lfEmail" name="email" type="email" autoComplete="email" />
              </div>
              <div className="field">
                <label htmlFor="lfPhone">Phone (optional)</label>
                <input id="lfPhone" name="phone" type="tel" autoComplete="tel" />
              </div>
              <div className="caperr" role="alert">
                {error}
              </div>
              <button className="btn pale" type="submit" disabled={sending}>
                {sending ? "One moment..." : "Show my result"}
              </button>
            </form>
          </div>
        )}

        {result && stage === "result" && (
          <div className="results" tabIndex={-1} ref={panel}>
            <div className="slabel">{result.label}</div>
            <p className="band">{result.band}</p>
            <p className="tally">{result.tally}</p>
            <p>{result.body}</p>
            <h4>What I would suggest next</h4>
            <ul>
              {result.next.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <div className="notdiag">{result.disclaimer}</div>
            <div className="btnrow noprint" style={{ marginTop: "18px", justifyContent: "flex-start" }}>
              <button type="button" className="btn pale" onClick={() => window.print()}>
                Print my result
              </button>{" "}
              <button
                type="button"
                className="btn ghost"
                style={{ color: "var(--ink)", borderColor: "var(--rule)" }}
                onClick={reset}
              >
                Start again
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
