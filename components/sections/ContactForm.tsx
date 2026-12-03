"use client";

import { useState } from "react";
import { checkLead, postLead } from "@/lib/lead-client";

/** Contact form. Labels, order and consent wording are the live form's, word for word. */
export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const lead = {
      firstName: get("firstName"),
      lastName: get("lastName"),
      email: get("email"),
      phone: get("phone"),
      message: get("message"),
      formName: "Contact Us",
    };
    const problem =
      checkLead(lead) ?? (lead.email !== get("confirmEmail") ? "Email addresses do not match." : null);
    setError(problem ?? "");
    if (problem) return;

    setState("sending");
    const sent = await postLead(lead);
    if (sent.ok) return setState("done");
    setState("idle");
    setError(sent.error ?? "Something went wrong. Please call us.");
  }

  if (state === "done") {
    return (
      <div className="cf-done" role="status">
        <h3>Thank you.</h3>
        <p>Your message has been received. We will reach out discreetly.</p>
      </div>
    );
  }

  return (
    <form className="cf" onSubmit={onSubmit} aria-busy={state === "sending"}>
      <div className="cf-pair">
        <input name="firstName" placeholder="First Name*" aria-label="First name" autoComplete="given-name" required />
        <input name="lastName" placeholder="Last Name*" aria-label="Last name" autoComplete="family-name" required />
      </div>
      <div className="cf-pair">
        <input type="email" name="email" placeholder="Email Address*" aria-label="Email address" autoComplete="email" required />
        <input type="email" name="confirmEmail" placeholder="Confirm Email*" aria-label="Confirm email" autoComplete="email" required />
      </div>
      <div>
        <label className="cf-label" htmlFor="cf-phone">
          Phone
        </label>
        <input id="cf-phone" type="tel" name="phone" autoComplete="tel" />
      </div>
      <div>
        <label className="cf-label" htmlFor="cf-message">
          Message
        </label>
        <textarea id="cf-message" name="message" placeholder="Message" maxLength={600} aria-describedby="cf-hint" />
        <p className="cf-hint" id="cf-hint">
          Please let us know about your situation
        </p>
      </div>
      <fieldset>
        <legend className="cf-label">Transactional Messages</legend>
        <label className="cf-consent">
          <input type="checkbox" name="smsTransactional" />
          <span>
            I consent to receive transactional messages from Lifestyle Interventions, including appointment reminders,
            appointment updates, account updates, and responses to my questions, at the phone number provided. Message
            frequency may vary. Message &amp; Data rates may apply. Reply HELP for help or STOP to opt-out.
          </span>
        </label>
      </fieldset>
      <fieldset>
        <legend className="cf-label">Marketing/Promotional</legend>
        <label className="cf-consent">
          <input type="checkbox" name="smsMarketing" />
          <span>
            I consent to receive marketing and promotional messages from Lifestyle Interventions, including special
            offers, discounts, and new program or service announcements, at the phone number provided. Message frequency
            may vary. Message &amp; Data rates may apply. Reply HELP for help or STOP to opt-out.
          </span>
        </label>
      </fieldset>
      <p className="cf-links">
        <a href="/privacy-policy/">Privacy Policy</a> | <a href="/terms-and-conditions/">Terms of Service</a>
      </p>
      {error && (
        <p className="cf-error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={state === "sending"}>
        {state === "sending" ? "Sending..." : "Submit"}
      </button>
    </form>
  );
}
