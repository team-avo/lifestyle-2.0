"use client";

import { TickQuiz } from "@/components/sections/TickQuiz";
import { carryingBands, carryingQuestions, frequency, lastThreeMonths } from "@/data/assessments";

/** "Are You Carrying Too Much?" 18 questions, each scored 0 to 3. */
export function CarryingQuiz() {
  return (
    <TickQuiz
      questions={carryingQuestions.map((q) => ({ text: lastThreeMonths + q }))}
      noun="Question"
      choices={frequency}
      storageKey="li_carrying_v1"
      anchorId="assessment"
      submitLabel="See my results"
      gateTitle="See your result"
      formName="Family Intervention Assessment"
      getResult={(answers) => {
        const scores = answers.map(Number);
        const total = scores.reduce((a, b) => a + b, 0);
        const often = scores.filter((s) => s === 3).length;
        const never = scores.filter((s) => s === 0).length;
        const band = carryingBands.find((b) => total <= b.max)!;
        return {
          label: "Your result",
          band: band.title,
          tally: `Total ${total} out of 54. You answered frequently to ${often} question${often === 1 ? "" : "s"}, and never to ${never}.`,
          body: band.body,
          next: band.next,
          disclaimer:
            "This is a frequency count of answers you gave, not a clinical measure. It does not diagnose anything, in you or in anyone else. If you are struggling with your own mental health, please speak to a qualified professional.",
          leadScore: `${total} of 54 (${band.title})`,
        };
      }}
    />
  );
}
