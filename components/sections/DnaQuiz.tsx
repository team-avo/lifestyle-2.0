"use client";

import { useEffect, useRef, useState } from "react";
import { dnaBands, dnaQuestions, frequency, lastThreeMonths } from "@/data/assessments";
import { checkLead, postLead } from "@/lib/lead-client";

/**
 * "Do You Need an Intervention?" 18 questions, then name and email, then the
 * result. As on the live site only the name, email and phone are sent: no
 * answers and no score.
 */
export function DnaQuiz() {
  const total = dnaQuestions.length;
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(total).fill(null));
  const [stage, setStage] = useState<"questions" | "gate" | "result">("questions");
  const [error, setError] = useState("");
  const gate = useRef<HTMLElement>(null);
  const results = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = stage === "gate" ? gate.current : stage === "result" ? results.current : null;
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [stage]);

  const done = answers.filter((a) => a !== null).length;
  const score = answers.reduce<number>((sum, a) => sum + (a ?? 0), 0);
  const band = dnaBands.find((b) => score <= b.max)!;

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const lead = {
      firstName: get("first_name"),
      email: get("email"),
      phone: get("phone"),
      formName: "Do You Need an Intervention",
    };
    const problem = checkLead(lead);
    setError(problem ?? "");
    if (problem) return;
    void postLead(lead); // the result never waits on this
    setStage("result");
  }

  function startOver() {
    setAnswers(Array(total).fill(null));
    setStage("questions");
    document.getElementById("dna-questions")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <>
      <section className="dna-sec dna-sec--sage" id="dna-questions">
        <div className="dna-container">
          <p className="dna-eb">The Assessment</p>
          <h2 className="dna-h2">18 questions, about five minutes</h2>
          <p className="dna-instr">Think back over the last three months. For each question, choose whichever answer fits best.</p>
          <form id="dna-assessment" onSubmit={(e) => e.preventDefault()}>
            {dnaQuestions.map((q, i) => (
              <fieldset key={q} className="dna-q">
                <legend>
                  <span className="dna-qnum">{i + 1}</span>
                  <span className="dna-qtxt">{lastThreeMonths + q}</span>
                </legend>
                <div className="dna-opts">
                  {frequency.map((f, value) => (
                    <label key={f.value} className="dna-opt">
                      <input
                        type="radio"
                        name={`q${i + 1}`}
                        value={f.value}
                        checked={answers[i] === value}
                        onChange={() => setAnswers((prev) => prev.map((a, j) => (j === i ? value : a)))}
                      />
                      <span>{f.label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
            <div className="dna-assess-actions">
              <button
                type="button"
                className="dna-btn dna-btn--navy"
                disabled={done < total}
                onClick={() => setStage("gate")}
              >
                See My Results
              </button>
              <p className="dna-count" aria-live="polite">
                {done} of {total} answered
              </p>
            </div>
          </form>
        </div>
      </section>

      {stage !== "questions" && (
        <section className="dna-sec dna-sec--paper" ref={gate}>
          <div className="dna-container">
            <p className="dna-eb">Get Your Results</p>
            <h2 className="dna-h2">Enter your details to see where things stand</h2>
            <p className="dna-lead">I’ll show you your results right away, and follow up by email if you’d like.</p>
            <form className="dna-formcard" noValidate onSubmit={submit}>
              <div className="dna-field">
                <label htmlFor="dna-fn">First Name</label>
                <input type="text" id="dna-fn" name="first_name" autoComplete="given-name" required />
              </div>
              <div className="dna-field">
                <label htmlFor="dna-em">Email Address</label>
                <input type="email" id="dna-em" name="email" autoComplete="email" required />
              </div>
              <div className="dna-field">
                <label htmlFor="dna-ph">
                  Phone <span className="opt">(optional)</span>
                </label>
                <input type="tel" id="dna-ph" name="phone" autoComplete="tel" />
              </div>
              {error && (
                <p className="dna-err" role="alert" style={{ display: "block" }}>
                  {error}
                </p>
              )}
              <p>
                <button className="dna-btn dna-btn--navy dna-btn--block" type="submit">
                  Show My Results
                </button>
              </p>
            </form>
            <p className="dna-privacy">
              Your information stays private and is never shared. Please don’t include any details about your loved
              one’s health in this form. <a href="/privacy-policy/">Privacy Policy</a>
            </p>
          </div>
        </section>
      )}

      {stage === "result" && (
        <section className="dna-sec dna-sec--paper" ref={results}>
          <div className="dna-container">
            <p className="dna-eb">Your Results</p>
            <p className="dna-result-score">
              Your score: <b>{score}</b> out of 54
            </p>
            <div className="dna-band">
              <p className="dna-band-tag">{band.title}</p>
              <h3>{band.title}</h3>
              <p>
                <span className="dna-band-label">What it means:</span> {band.body}
              </p>
              <p>
                <span className="dna-band-label">Next step:</span> {band.next[0]}
              </p>
            </div>
            <div className="dna-safety">
              <h3>If Safety Is a Concern Right Now</h3>
              <p>
                If you or someone you know is in immediate danger, call 911. The 988 Suicide and Crisis Lifeline is
                available by call or text, 24 hours a day. The SAMHSA National Helpline offers free, confidential
                support at 1-800-662-4357.
              </p>
            </div>
            <div className="dna-ctabox">
              <h3>If This Feels Familiar</h3>
              <p>
                You don’t need to have all the answers before reaching out. If any of this feels true for your family,
                I’m glad to talk it through with you. Costs and next steps come up naturally in that first
                conversation.
              </p>
              <p>
                <a className="dna-phone" href="tel:8668260985">
                  866-826-0985
                </a>
                <br />
                <a className="dna-btn dna-btn--navy" href="/about/">
                  Set Up a Time
                </a>
              </p>
            </div>
            <p>
              <button className="dna-startover" type="button" onClick={startOver}>
                Start over
              </button>
            </p>
          </div>
        </section>
      )}
    </>
  );
}
