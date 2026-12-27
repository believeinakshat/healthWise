/** Everything the checks can ask. Each question is asked once, and every check that needs it reads the same answer. */
export type HeartPast = "attack" | "angina" | "failure" | "legs";

export interface Answers {
  age: number;
  sex: "man" | "woman";
  /** The closest relative who has had diabetes. */
  family: "none" | "distant" | "close";
  /** Centimetres. */
  height: number;
  /** Kilograms. */
  weight: number;
  /** Centimetres. */
  waist: number;
  active: boolean;
  greens: boolean;
  /** Blood pressure medicine, taken regularly. */
  medicine: "never" | "before" | "now";
  /** High blood sugar in any test, ever. */
  glucose: boolean;
  /** Top blood pressure number, in mmHg. */
  systolic: number;
  smoker: boolean;
  diabetic: boolean;
  /** Heart and circulation problems so far. Empty means none. */
  heart: HeartPast[];
  highPressure: boolean;
  anaemia: boolean;
  protein: boolean;
}

export type Field = keyof Answers;
export type Given = { [K in Field]: Answers[K] | null };

export const NOTHING: Given = {
  age: null, sex: null, family: null, height: null, weight: null, waist: null, active: null, greens: null, medicine: null,
  glucose: null, systolic: null, smoker: null, diabetic: null, heart: null, highPressure: null, anaemia: null, protein: null,
};

export const EXAMPLE: Answers = {
  age: 52, sex: "man", family: "close", height: 172, weight: 91, waist: 99, active: false, greens: false, medicine: "never",
  glucose: false, systolic: 142, smoker: true, diabetic: false, heart: [], highPressure: true, anaemia: false, protein: false,
};

/** Body mass index to one decimal, the way the published levels are written. */
export const bmiOf = (height: number, weight: number) => Math.round((weight / (height / 100) ** 2) * 10) / 10;

export type StepId = "active" | "greens" | "waist" | "weight" | "smoker" | "systolic";
export interface Change { id: StepId; change: Partial<Answers> }

/** The next weight worth aiming for: a BMI just under 30, or just under 25. */
export function weightChange(a: Pick<Answers, "height" | "weight">): Change[] {
  const bmi = bmiOf(a.height, a.weight);
  if (bmi < 25) return [];
  const goal = bmi >= 30 ? 30 : 25;
  let weight = Math.floor(a.weight);
  while (bmiOf(a.height, weight) >= goal) weight -= 1;
  return [{ id: "weight", change: { weight } }];
}
