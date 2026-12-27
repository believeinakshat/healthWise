"use client";

import { useId } from "react";

interface ChoiceProps<T> {
  question: string;
  hint?: string;
  value: T | null;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}

/** One question with a few answers to press. */
export function Choice<T extends string | boolean>({ question, hint, value, options, onChange }: ChoiceProps<T>) {
  const name = useId();
  return (
    <fieldset>
      <legend className="font-semibold">{question}</legend>
      {hint && <p className="text-(--muted)">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-3">
        {options.map((option) => (
          <label key={option.label} className="press">
            <input type="radio" name={name} className="sr-only" checked={value === option.value} onChange={() => onChange(option.value)} />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

interface SeveralProps<T> {
  question: string;
  hint?: string;
  value: T[] | null;
  options: { value: T; label: string }[];
  none: string;
  onChange: (value: T[]) => void;
}

/** One question where more than one answer can be true, or none. */
export function Several<T extends string>({ question, hint, value, options, none, onChange }: SeveralProps<T>) {
  return (
    <fieldset>
      <legend className="font-semibold">{question}</legend>
      {hint && <p className="text-(--muted)">{hint}</p>}
      <div className="mt-3 flex flex-wrap gap-3">
        {options.map((option) => {
          const on = value?.includes(option.value) ?? false;
          return (
            <label key={option.value} className="press">
              <input type="checkbox" className="sr-only" checked={on}
                onChange={() => onChange(on ? (value ?? []).filter((each) => each !== option.value) : [...(value ?? []), option.value])} />
              {option.label}
            </label>
          );
        })}
        <label className="press">
          <input type="checkbox" className="sr-only" checked={value?.length === 0} onChange={() => onChange([])} />
          {none}
        </label>
      </div>
    </fieldset>
  );
}

interface SliderProps {
  label: string;
  hint?: string;
  value: number | null;
  /** Where the handle rests until it is moved. */
  start: number;
  min: number;
  max: number;
  step?: number;
  show: (value: number) => string;
  onChange: (value: number) => void;
}

/** A slider with fine steps on both sides. It counts as answered once it has been touched. */
export function Slider({ label, hint, value, start, min, max, step = 1, show, onChange }: SliderProps) {
  const id = useId();
  const at = value ?? start;
  const move = (by: number) => onChange(Math.min(max, Math.max(min, at + by)));
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">{label}</label>
        <span className={value === null ? "text-(--muted)" : "text-xl font-bold tabular-nums"}>{value === null ? "Slide to answer" : show(value)}</span>
      </div>
      {hint && <p className="text-(--muted)">{hint}</p>}
      <div className="mt-2 flex items-center gap-3">
        <button type="button" className="press round" aria-label={`${label}: less`} onClick={() => move(-step)}>−</button>
        <input
          id={id}
          type="range"
          className={value === null ? "waiting" : undefined}
          style={{ "--fill": `${((at - min) / (max - min)) * 100}%` } as React.CSSProperties}
          min={min}
          max={max}
          step={step}
          value={at}
          aria-valuetext={value === null ? "Not answered yet" : show(value)}
          onChange={(event) => onChange(Number(event.target.value))}
          onClick={() => { if (value === null) onChange(at); }}
        />
        <button type="button" className="press round" aria-label={`${label}: more`} onClick={() => move(step)}>+</button>
      </div>
    </div>
  );
}
