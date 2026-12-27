import type { Answers, Change, Field, Given } from "./answers.ts";
import { DIABETES_MOST, diabetesChanges, diabetesParts, diabetesScore, type Part } from "./diabetes.ts";
import { healthyTwin, heartChanges, heartRisk } from "./heart.ts";
import { KIDNEY_MOST, kidneyParts, kidneyScore } from "./kidneys.ts";

/** `few` to `many` people out of 100. `upTo` is the last value in the level, and `wide` its share of the scale. */
export interface Level { name: string; upTo: number; wide: number; few?: number; many?: number; advice: string }

export interface Outcome { value: number; few: number; many: number; level: Level }

export interface Check {
  id: "diabetes" | "heart" | "kidneys";
  name: string;
  /** For buttons that offer this check next. */
  offer: string;
  test: string;
  who: string;
  asks: Field[];
  /** Why this check can't help this person, if it can't. */
  blocked: (given: Given) => string | null;
  /** The rest is only used once every question in `asks` is answered. */
  value: (a: Answers) => number;
  levels: Level[];
  scale: { most: number; high: string };
  unit: string;
  /** Follows "12 in 100 people with this score". */
  expects: string;
  parts?: (a: Answers) => Part[];
  /** The value for someone the same age and sex with healthy numbers. */
  healthy?: (a: Answers) => number;
  changes: (a: Answers) => Change[];
  /** Something a low result shouldn't hide. */
  even?: (a: Answers) => string | null;
}

export const CHECKS: Check[] = [
  {
    id: "diabetes", name: "Type 2 diabetes", offer: "Check diabetes", test: "Finnish Diabetes Risk Score",
    who: "For adults who feel well and don't have diabetes.",
    asks: ["age", "sex", "family", "height", "weight", "waist", "medicine", "active", "greens", "glucose"],
    blocked: (given) => (given.diabetic ? "This check is for people who don't have diabetes. Keep going to your diabetes check-ups. The heart and kidney checks may still help you." : null),
    value: diabetesScore, unit: `of ${DIABETES_MOST} points`, scale: { most: DIABETES_MOST + 1, high: "High from 15" },
    expects: "are expected to get type 2 diabetes within 10 years",
    levels: [
      { name: "Low to moderate", upTo: 14, wide: 15, few: 1, many: 17, advice: "At this score, Canadian guidance doesn't suggest a routine blood test. Take the check again if something changes, such as your weight." },
      { name: "High", upTo: 20, wide: 6, few: 33, many: 33, advice: "Show this to a doctor and ask about an HbA1c test. It's a blood test that shows your average blood sugar over the past 2 to 3 months. At this score, Canadian guidance suggests one every 3 to 5 years." },
      { name: "Very high", upTo: DIABETES_MOST, wide: 6, few: 50, many: 50, advice: "Book a doctor's visit and ask for an HbA1c test. It's a blood test that shows your average blood sugar over the past 2 to 3 months. At this score, Canadian guidance suggests one every year." },
    ],
    parts: diabetesParts, changes: diabetesChanges,
    even: (a) => (a.glucose ? "You've had high blood sugar before, so talk to your doctor about a blood test, whatever your score." : null),
  },
  {
    id: "heart", name: "Heart and stroke", offer: "Check your heart", test: "Framingham heart and circulation risk score",
    who: "For ages 30 to 74, if you've never had heart disease or a stroke.",
    asks: ["age", "sex", "heart", "diabetic", "height", "weight", "systolic", "medicine", "smoker"],
    blocked: (given) => {
      if (given.heart?.length) return "This check only works for people who've never had heart disease, a stroke or narrowed arteries. Keep going to your check-ups, and don't stop any medicine without asking your doctor.";
      if (given.age !== null && (given.age < 30 || given.age > 74)) return "This check only works for ages 30 to 74. A doctor can check your heart health another way.";
      return null;
    },
    value: (a) => Math.round(heartRisk(a)), unit: "in 100", scale: { most: 40, high: "High from 20" },
    expects: "are expected to have a heart attack, stroke, heart failure or another heart or artery problem within 10 years",
    levels: [
      { name: "Low", upTo: 9, wide: 10, advice: "Your risk is low for now. Not smoking, staying active and having your blood pressure checked will help keep it that way." },
      { name: "Medium", upTo: 19, wide: 10, advice: "Show this to a doctor and ask about a cholesterol test. It gives a fuller picture of your risk." },
      { name: "High", upTo: 100, wide: 20, advice: "Book a doctor's visit soon. Ask about your blood pressure, a cholesterol test and what could lower your risk." },
    ],
    healthy: (a) => Math.round(heartRisk(healthyTwin(a))), changes: heartChanges,
    even: (a) =>
      a.systolic >= 140 ? "Your blood pressure number is high, even though your 10-year risk is low. Have a doctor or nurse check it." :
      a.diabetic ? "Diabetes raises your risk over a lifetime, so ask for regular heart check-ups." :
      a.smoker ? "Smoking harms your heart at any age. Stopping is one of the best things you can do for it." : null,
  },
  {
    id: "kidneys", name: "Chronic kidney disease", offer: "Check your kidneys", test: "SCORED kidney questionnaire",
    who: "For adults who haven't been told they have kidney disease. Chronic means long-term.",
    asks: ["age", "sex", "heart", "diabetic", "highPressure", "anaemia", "protein"],
    blocked: () => null,
    value: kidneyScore, unit: `of ${KIDNEY_MOST} points`, scale: { most: KIDNEY_MOST + 1, high: "High from 4" },
    expects: "have chronic kidney disease now, often without knowing it",
    levels: [
      { name: "Low", upTo: 3, wide: 4, few: 1, many: 1, advice: "You probably don't have chronic kidney disease now. The test's authors suggest checking again every year." },
      { name: "High", upTo: KIDNEY_MOST, wide: 9, few: 20, many: 20, advice: "This doesn't mean you have it. About 4 in 5 people with a high score don't. But ask a doctor for a blood test (creatinine) and a urine test to find out." },
    ],
    parts: kidneyParts, changes: () => [],
    even: (a) => (a.highPressure || a.diabetic || a.heart.length > 0 || a.protein ? "Some of your answers mean you should have regular kidney tests anyway. Ask your doctor about them." : null),
  },
];

export const leftIn = (check: Check, given: Given) => check.asks.filter((field) => given[field] === null).length;

export function outcomeOf(check: Check, a: Answers): Outcome {
  const value = check.value(a);
  const level = check.levels.find((each) => value <= each.upTo) ?? check.levels[check.levels.length - 1];
  const solid = Math.max(1, value);
  return { value, level, few: level.few ?? solid, many: level.many ?? solid };
}

export interface Step extends Change { saves: number }
export const stepsOf = (check: Check, a: Answers): Step[] =>
  check.changes(a).map((step) => ({ ...step, saves: check.value(a) - check.value({ ...a, ...step.change }) }));

export function peopleIn(check: Check, { few, many, value }: Outcome) {
  if (few !== many) return `Between ${few} and ${many}`;
  return check.id === "heart" && value < 1 ? "Fewer than 1" : `About ${many}`;
}
