"use client";

import { useRef, useState } from "react";
import { EXAMPLE, NOTHING, type Answers, type Field, type Given, type StepId } from "@/lib/answers";
import { CHECKS, leftIn, outcomeOf, stepsOf, type Check as CheckType } from "@/lib/checks";
import { About } from "./About";
import { Next } from "./Next";
import { Questions } from "./Questions";
import { Result } from "./Result";

const count = (n: number) => `${n} ${n === 1 ? "question" : "questions"}`;

export function Check() {
  const [given, setGiven] = useState<Given>(NOTHING);
  const [example, setExample] = useState(false);
  const [metric, setMetric] = useState(true);
  const [check, setCheck] = useState<CheckType>(CHECKS[0]);
  /** Questions already answered in another check when this one was opened. */
  const [carried, setCarried] = useState<Field[]>([]);
  const [tried, setTried] = useState<StepId[]>([]);
  const result = useRef<HTMLElement>(null);
  const top = useRef<HTMLHeadingElement>(null);

  const set = (change: Partial<Given>) => setGiven((before) => ({ ...before, ...change }));
  const fill = (answers: Given, isExample: boolean) => { setGiven(answers); setExample(isExample); setTried([]); setCarried([]); };
  const open = (next: CheckType) => {
    setCheck(next);
    setTried([]);
    // A finished check opens with everything in view. Otherwise only the new questions do.
    setCarried(example || leftIn(next, given) === 0 ? [] : next.asks.filter((field) => given[field] !== null));
  };
  const openNext = (next: CheckType) => { open(next); requestAnimationFrame(() => { top.current?.focus({ preventScroll: true }); top.current?.scrollIntoView(); }); };

  const left = leftIn(check, given);
  const blocked = check.blocked(given);
  const answers = left === 0 && !blocked ? (given as Answers) : null;
  const steps = answers ? stepsOf(check, answers) : [];
  const trying = steps.filter((step) => tried.includes(step.id));
  const now = answers && outcomeOf(check, answers);
  const then = answers && outcomeOf(check, trying.reduce<Answers>((all, step) => ({ ...all, ...step.change }), answers));
  const onTry = (id: StepId) => setTried(tried.includes(id) ? tried.filter((other) => other !== id) : [...tried, id]);

  const started = Object.values(given).some((value) => value !== null);
  const units = { metric, onUnits: () => setMetric(!metric) };
  const status = (each: CheckType) => {
    if (each.blocked(given)) return "Not for you";
    const remaining = leftIn(each, given);
    if (remaining === 0) return `${outcomeOf(each, given as Answers).level.name} risk`;
    return remaining === each.asks.length ? count(remaining) : `${count(remaining)} left`;
  };
  const others = CHECKS.filter((each) => each !== check && !each.blocked(given) && leftIn(each, given) > 0);

  return (
    <>
      <fieldset className="mt-10">
        <legend className="font-semibold">Pick a check. Your answers carry over to the others.</legend>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {CHECKS.map((each) => (
            <label key={each.id} className="press pick">
              <input type="radio" name="check" className="sr-only" checked={each === check} onChange={() => open(each)} />
              <span className="text-lg font-bold">{each.name}</span>
              <span className="font-medium">{status(each)}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 flex min-h-12 flex-wrap items-center gap-3">
        <p className="mr-auto">{example ? <strong>These are a made-up person&apos;s answers, not yours.</strong> : <>{check.who} <a href="#signs">Feeling unwell?</a></>}</p>
        {!started && <button type="button" className="press" onClick={() => fill(EXAMPLE, true)}>Show me an example first</button>}
        {started && <button type="button" className="press" onClick={() => fill(NOTHING, false)}>{example ? "Use my own answers" : "Start again"}</button>}
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div className="grid gap-6">
          <h2 ref={top} tabIndex={-1} className="scroll-mt-6 outline-none">{check.name}</h2>
          <Questions asks={check.asks.filter((field) => !carried.includes(field))} given={given} set={set} prefix="new" {...units} />
          {carried.length > 0 && (
            <details key={check.id}>
              <summary className="press">{carried.length === 1 ? "1 answer" : `${carried.length} answers`} carried over. Check or change them</summary>
              <div className="mt-6 grid gap-6">
                <Questions asks={carried} given={given} set={set} prefix="kept" {...units} />
              </div>
            </details>
          )}
          {started && !blocked && (
            <button type="button" className="press jump lg:hidden" onClick={() => result.current?.scrollIntoView()}>
              {left > 0 ? `${count(left)} left` : example ? "See their result" : "See your result"}
            </button>
          )}
        </div>

        <Result ref={result} check={check} left={left} blocked={blocked} now={now} then={then} trying={trying.length > 0} even={answers && check.even ? check.even(answers) : null} example={example} />

        {(answers || blocked) && (
          <div className="grid gap-6">
            {answers && then && <Next check={check} given={answers} steps={steps} tried={tried} then={then} onTry={onTry} metric={metric} example={example} />}
            {others.length > 0 && (
              <section className="clay" aria-labelledby="more">
                <h3 id="more">Check something else</h3>
                <p className="mt-1 text-(--muted)">Any answers you&apos;ve given carry over.</p>
                <div className="mt-4 grid gap-3">
                  {others.map((each) => (
                    <button key={each.id} type="button" className="press between" onClick={() => openNext(each)}>
                      {each.offer}<span className="whitespace-nowrap">{status(each)}</span>
                    </button>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </div>

      <About id={check.id} />
    </>
  );
}
