/**
 * The Finnish Diabetes Risk Score (FINDRISC), by Jaana Lindström and Jaakko Tuomilehto.
 * Points and risk levels are the ones published by the Canadian Task Force on Preventive Health Care:
 * https://canadiantaskforce.ca/tools-resources/type-2-diabetes-2/type-2-diabetes-clinician-findrisc/
 */

import { bmiOf, weightChange, type Answers, type Change } from "./answers.ts";

export const DIABETES_MOST = 26;

const agePoints = (age: number) => (age < 45 ? 0 : age < 55 ? 2 : age < 65 ? 3 : 4);
const bmiPoints = (bmi: number) => (bmi < 25 ? 0 : bmi < 30 ? 1 : 3);
/** Waists from `from` to `to` centimetres score 3, anything above scores 4. */
export const WAIST = { man: { from: 94, to: 102 }, woman: { from: 80, to: 88 } };
const waistPoints = (sex: Answers["sex"], waist: number) => {
  const cm = Math.round(waist);
  return cm < WAIST[sex].from ? 0 : cm <= WAIST[sex].to ? 3 : 4;
};
const FAMILY = { none: 0, distant: 3, close: 5 };

export interface Part { name: string; points: number; most: number }

export const diabetesParts = (a: Answers): Part[] => [
  { name: "Age", points: agePoints(a.age), most: 4 },
  { name: "Diabetes in the family", points: FAMILY[a.family], most: 5 },
  { name: "Weight for your height (BMI)", points: bmiPoints(bmiOf(a.height, a.weight)), most: 3 },
  { name: "Waist", points: waistPoints(a.sex, a.waist), most: 4 },
  { name: "Not active every day", points: a.active ? 0 : 2, most: 2 },
  { name: "No daily fruit or vegetables", points: a.greens ? 0 : 1, most: 1 },
  { name: "Blood pressure medicine", points: a.medicine === "never" ? 0 : 2, most: 2 },
  { name: "High blood sugar before", points: a.glucose ? 5 : 0, most: 5 },
];

export const diabetesScore = (a: Answers) => diabetesParts(a).reduce((sum, part) => sum + part.points, 0);

/** One reachable step for each thing a person can change. */
export function diabetesChanges(a: Answers): Change[] {
  const changes: Change[] = [];
  if (!a.active) changes.push({ id: "active", change: { active: true } });
  if (!a.greens) changes.push({ id: "greens", change: { greens: true } });
  const limit = WAIST[a.sex];
  const waist = Math.round(a.waist);
  if (waist > limit.to) changes.push({ id: "waist", change: { waist: limit.to } });
  else if (waist >= limit.from) changes.push({ id: "waist", change: { waist: limit.from - 1 } });
  return [...changes, ...weightChange(a)];
}
