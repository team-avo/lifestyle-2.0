"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { checkLead, postLead } from "@/lib/lead-client";

type Props = Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> & {
  formName: string;
  /** Thank-you page that carries the PDF download. */
  next?: string;
  /** Shown in place of the form when there is no thank-you page. */
  success?: React.ReactNode;
};

/**
 * Guide request form. The page supplies its own fields; this handles sending.
 *
 * As on the live site the guide is delivered by the thank-you page, so the
 * visitor still gets it if the lead could not be forwarded (the API route logs
 * that). Unlike the live site, their details never go into the URL.
 */
export function GuideForm({ formName, next, success, children, ...form }: Props) {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "sending") return;
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();
    const lead = { firstName: get("first_name"), email: get("email"), phone: get("phone"), formName };

    const problem = checkLead(lead);
    setError(problem ?? "");
    if (problem) return;

    setState("sending");
    // Bots fill the hidden field; people never see it.
    if (!get("lsi_hp")) await postLead(lead);
    if (next) router.push(next);
    else setState("done");
  }

  if (state === "done") return <div role="status">{success}</div>;

  return (
    <form {...form} onSubmit={onSubmit} aria-busy={state === "sending"}>
      {children}
      {error && (
        <p role="alert" style={{ color: "#b0392e" }}>
          {error}
        </p>
      )}
    </form>
  );
}
