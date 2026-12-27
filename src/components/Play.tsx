"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { EXAMPLE, type Answers, type StepId } from "@/lib/answers";
import { CHECKS, outcomeOf, peopleIn, stepsOf } from "@/lib/checks";
import { Beads } from "./Beads";
import { Logo } from "./Logo";
import { nameOf } from "./Next";

const never = () => () => {};

/** Shows the small game instead of the page when the address ends in ?card. That's how the portfolio embeds it. */
export function CardOr({ children }: { children: React.ReactNode }) {
  const card = useSyncExternalStore(never, () => new URLSearchParams(location.search).has("card"), () => false);

  // Follow the theme button of the page around this one.
  useEffect(() => {
    const follow = (event: StorageEvent) => {
      if (event.key === "theme" && (event.newValue === "light" || event.newValue === "dark")) document.documentElement.dataset.theme = event.newValue;
    };
    window.addEventListener("storage", follow);
    return () => window.removeEventListener("storage", follow);
  }, []);

  return card ? <Play /> : <div className="page">{children}</div>;
}

// Only these two have steps to try.
const GAMES = CHECKS.filter((check) => check.id !== "kidneys");
const ILL = { diabetes: "get type 2 diabetes", heart: "have a heart or artery problem", kidneys: "" };

function Play() {
  const [check, setCheck] = useState(GAMES[1]);
  const [tried, setTried] = useState<StepId[]>([]);

  const steps = stepsOf(check, EXAMPLE);
  const now = outcomeOf(check, EXAMPLE);
  const then = outcomeOf(check, steps.filter((step) => tried.includes(step.id)).reduce<Answers>((all, step) => ({ ...all, ...step.change }), EXAMPLE));
  const all = steps.every((step) => tried.includes(step.id));
  const flip = (id: StepId) => setTried(tried.includes(id) ? tried.filter((other) => other !== id) : [...tried, id]);

  return (
    <main className="play">
      <div>
        <h1 className="text-2xl font-bold">Meet Sam, {EXAMPLE.age}</h1>
        <p className="text-(--muted)">Sam smokes, has high blood pressure and isn&apos;t very active. Can you empty some pink beads from the bowl?</p>
      </div>

      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Which risk?</legend>
        {GAMES.map((each) => (
          <label key={each.id} className="press">
            <input type="radio" name="game" className="sr-only" checked={each === check} onChange={() => { setCheck(each); setTried([]); }} />
            {each.name}
          </label>
        ))}
      </fieldset>

      <div className="play-table">
        <div>
          <Beads few={then.few} many={then.many} label={`${peopleIn(check, then)} of 100 beads are pink`} />
          <p className="mt-4 text-center" aria-live="polite">
            <strong className="block text-xl leading-snug">{peopleIn(check, then)} in 100</strong>
            people like Sam {ILL[check.id]} within 10 years
          </p>
        </div>
        <div className="grid content-center gap-2.5">
          {steps.map((step) => (
            <button key={step.id} type="button" className="press between" aria-pressed={tried.includes(step.id)} onClick={() => flip(step.id)}>{nameOf(step, true)}</button>
          ))}
          <p className="play-says" aria-live="polite">
            {tried.length === 0 ? "Press a step to see what it does." : <><strong>{now.value} down to {then.value} {check.id === "heart" ? "in 100" : "points"}: {then.level.name.toLowerCase()} risk.</strong> {all ? "That's everything Sam can change here." : "What else could Sam do?"}</>}
          </p>
        </div>
      </div>
      <Logo className="watermark" />
    </main>
  );
}
