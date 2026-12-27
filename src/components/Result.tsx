"use client";

import type { Ref } from "react";
import { peopleIn, type Check, type Outcome } from "@/lib/checks";
import { Beads } from "./Beads";

interface Props {
  ref: Ref<HTMLElement>;
  check: Check;
  /** Questions still to answer. The risk shows once there are none. */
  left: number;
  /** Why this check can't help this person, if it can't. */
  blocked: string | null;
  /** The person's own result, and the result with the steps they are trying. */
  now: Outcome | null;
  then: Outcome | null;
  trying: boolean;
  /** Something a low result shouldn't hide. */
  even: string | null;
  example: boolean;
}

export function Result({ ref, check, left, blocked, now, then, trying, even, example }: Props) {
  const title = example ? "Their result" : "Your result";
  if (blocked) {
    return (
      <section ref={ref} className="clay result" aria-labelledby="result">
        <h2 id="result">This check isn&apos;t for you</h2>
        <p aria-live="polite">{blocked}</p>
      </section>
    );
  }
  const { most, high } = check.scale;
  return (
    <section ref={ref} className="clay result" aria-labelledby="result">
      <h2 id="result">{title}</h2>
      <Beads few={then?.few ?? 0} many={then?.many ?? 0} label={then ? `${peopleIn(check, then)} of 100 beads are coloured` : "100 beads, none coloured yet"} />

      <div aria-live="polite" className="text-center">
        {then ? (
          <>
            <p className="text-2xl leading-snug font-bold">{peopleIn(check, then)} in 100 people</p>
            <p className="mx-auto max-w-[38ch] text-(--muted)">with {trying ? "the new" : check.id === "heart" ? "these" : "this"} {check.id === "heart" ? "answers" : "score"} {check.expects}.</p>
          </>
        ) : (
          <>
            <p className="text-2xl leading-snug font-bold">{left === check.asks.length ? "Each bead is one person" : `${left} ${left === 1 ? "question" : "questions"} to go`}</p>
            <p className="mx-auto max-w-[38ch] text-(--muted)">Answer every question to see how many out of 100 people like you are at risk.</p>
          </>
        )}
      </div>

      {now && then && (
        <>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4">
              <span className="font-semibold">{then.level.name} risk</span>
              <span>
                {trying && <><span className="sr-only">down from </span><s className="text-(--muted)">{now.value}</s> </>}
                <strong className="text-xl tabular-nums">{then.value}</strong> {check.unit}
              </span>
            </div>
            <div className="scale" aria-hidden="true">
              {check.levels.map((level, i) => <i key={level.name} className={i === 0 ? "" : i === 1 && check.levels.length > 2 ? "mid" : "top"} style={{ flexGrow: level.wide }} />)}
              <b style={{ left: `${(Math.min(then.value + 0.5, most - 0.5) / most) * 100}%` }} />
            </div>
            <div className="flex justify-between text-(--muted)" aria-hidden="true"><span>Lower risk</span><span>{high}</span></div>
          </div>

          <p>
            {trying && <strong>For {example ? "their" : "your"} real result of {now.value} {check.unit}: </strong>}
            {now.level.advice}
          </p>
          {even && now.level === check.levels[0] && <p className="urgent !mt-0"><strong>Don&apos;t skip this.</strong> {even}</p>}
          <p><a href="#accuracy">How accurate is this?</a></p>
        </>
      )}
    </section>
  );
}
