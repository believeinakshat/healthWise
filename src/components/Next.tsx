"use client";

import { useState } from "react";
import type { Answers, StepId } from "@/lib/answers";
import { CHECKS, leftIn, outcomeOf, peopleIn, type Check, type Outcome, type Step } from "@/lib/checks";

export function nameOf({ id, change }: Step, metric: boolean) {
  switch (id) {
    case "active": return "Be active for more than 30 minutes every day";
    case "greens": return "Eat fruit or vegetables every day";
    case "smoker": return "Stop smoking";
    case "systolic": return `Bring your top blood pressure number to ${change.systolic}`;
    case "waist": return `Bring your waist to ${metric ? `${change.waist} cm` : `${Math.floor(((change.waist ?? 0) / 2.54) * 2) / 2} in`}`;
    case "weight": return `Reach ${metric ? `${change.weight} kg` : `${Math.floor((change.weight ?? 0) / 0.45359237)} lb`}`;
  }
}

interface Props {
  check: Check;
  given: Answers;
  steps: Step[];
  tried: StepId[];
  /** The result with the steps being tried. */
  then: Outcome;
  onTry: (id: StepId) => void;
  metric: boolean;
  example: boolean;
}

/** What to do with a finished result: steps to try, what adds to it, and a copy for the doctor. */
export function Next({ check, given, steps, tried, then, onTry, metric, example }: Props) {
  const [copied, setCopied] = useState("");
  const now = outcomeOf(check, given);
  const heart = check.id === "heart";
  const parts = check.parts?.(given).filter((part) => part.points > 0).sort((a, b) => b.points - a.points);
  const healthy = check.healthy?.(given);
  const save = (n: number) => (n === 0 ? "under 1" : `−${n}${heart ? " in 100" : n === 1 ? " point" : " points"}`);

  const copy = async () => {
    const done = CHECKS.filter((each) => leftIn(each, given) === 0 && !each.blocked(given));
    const text = done.map((each) => {
      const own = outcomeOf(each, given);
      const adds = each.parts?.(given).filter((part) => part.points > 0).map((part) => `${part.name} ${part.points}`).join(", ");
      return [
        `${each.name}: ${own.level.name.toLowerCase()} risk`,
        `${each.test}: ${own.value} ${each.unit}`,
        `${peopleIn(each, own)} in 100 people like this ${each.expects}.`,
        ...(adds ? [`Points from: ${adds}`] : []),
      ].join("\n");
    });
    try {
      await navigator.clipboard.writeText([...text, "Estimates from HealthWise, not a diagnosis."].join("\n\n"));
      setCopied("Copied. Paste it into a note or a message to your doctor.");
    } catch {
      setCopied("Copying is blocked here. A screenshot works too.");
    }
  };

  return (
    <>
      {steps.length > 0 && (
        <section className="clay" aria-labelledby="steps">
          <h3 id="steps">What could bring it down</h3>
          <p className="mt-1 text-(--muted)">Press one or more to try them.</p>
          <div className="mt-4 grid gap-3">
            {steps.map((step) => (
              <button key={step.id} type="button" className="press between" aria-pressed={tried.includes(step.id)} onClick={() => onTry(step.id)}>
                {nameOf(step, metric)}
                <span className="whitespace-nowrap">{save(step.saves)}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 min-h-14" aria-live="polite">
            {then.value < now.value && <><strong>{now.value} down to {then.value} {heart ? "in 100" : "points"}.</strong> {now.level === then.level ? "The risk level stays the same for now, but healthy habits still help." : `That's a move from ${now.level.name.toLowerCase()} to ${then.level.name.toLowerCase()} risk.`}</>}
          </p>
          {heart && <p className="text-(--muted)">These are estimates. They compare you with people who already live this way, and your own risk may take years to drop that far. Don&apos;t change any medicine without asking your doctor.</p>}
          {check.id === "diabetes" && <p className="mt-2 text-(--muted)">A lower score isn&apos;t a guarantee, but losing extra weight, eating well and being active do help prevent or delay type 2 diabetes.</p>}
        </section>
      )}

      <section className="clay" aria-labelledby="points">
        <h3 id="points">{parts ? "Where the points come from" : "Compared with healthy numbers"}</h3>
        {healthy !== undefined && (
          <p className="mt-3">
            {now.value > healthy
              ? <>For someone {example ? "their" : "your"} age with a top blood pressure number of 120, a BMI of 22.5, no diabetes and no smoking, it&apos;s <strong>{healthy < 1 ? "fewer than 1" : `about ${healthy}`} in 100</strong>.</>
              : <>{example ? "Their" : "Your"} risk is already about as low as it gets at this age.</>}
          </p>
        )}
        {parts && (parts.length === 0 ? <p className="mt-3">Nothing added any points.</p> : (
          <ul className="mt-4 grid gap-4">
            {parts.map((part) => (
              <li key={part.name}>
                <div className="flex justify-between gap-4"><span>{part.name}</span><span className="whitespace-nowrap tabular-nums">{part.points} of {part.most}</span></div>
                <div className="bar" aria-hidden="true"><i style={{ width: `${part.points * 20}%` }} /></div>
              </li>
            ))}
          </ul>
        ))}
        {check.id === "diabetes" && given.age < 35 && <p className="mt-4 text-(--muted)">The test was first built with people aged 35 and over, so it may be less accurate at {given.age}.</p>}
        {!example && (
          <>
            <button type="button" className="press main mt-6" onClick={copy}>Copy for my doctor</button>
            <p aria-live="polite" className="mt-2 min-h-7">{copied}</p>
          </>
        )}
      </section>
    </>
  );
}
