"use client";

import { TickQuiz } from "@/components/sections/TickQuiz";
import { signalBands, signals } from "@/data/assessments";

const choices = [
  { label: "Yes", value: "yes" },
  { label: "Not sure", value: "unsure" },
  { label: "No", value: "no" },
];

// Signals 7 and 8 carry extra weight, so the result comments on them separately.
const keySignalNote = [
  "Neither signal 7 nor signal 8 is in place yet. A family that cannot agree, or has nothing concrete to offer, tends to struggle whatever else is true.",
  "One of the two most important signals, 7 and 8, is not yet in place. That is usually the best place to start.",
  "You answered yes to both signal 7 and signal 8, which are the two that matter most.",
];

/** "When to Stage an Intervention" 10-signal checklist, scored on the number of yes answers. */
export function SignalQuiz() {
  return (
    <TickQuiz
      questions={signals}
      noun="Signal"
      choices={choices}
      storageKey="li_whenintervene_v1"
      anchorId="checklist"
      submitLabel="See what this suggests"
      gateTitle="See what this suggests"
      formName="When to Stage an Intervention"
      getResult={(answers) => {
        const yes = answers.filter((a) => a === "yes").length;
        const unsure = answers.filter((a) => a === "unsure").length;
        const key = [answers[6], answers[7]].filter((a) => a === "yes").length;
        const band = signalBands.find((b) => yes <= b.max)!;
        return {
          label: "What this suggests",
          band: band.title,
          tally: `${yes} of 10 signals present${unsure ? `, and ${unsure} you were unsure about` : ""}. ${keySignalNote[key]}`,
          body: band.body,
          next: band.next,
          disclaimer:
            "This counts the answers you gave. It is not a clinical measure and it does not diagnose anything, in you or in anyone else. Please do not use the number to settle a disagreement with another family member. Its purpose is to help you think.",
          leadScore: `${yes} of 10 signals (${band.title})`,
        };
      }}
    />
  );
}
