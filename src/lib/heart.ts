/**
 * The Framingham general cardiovascular risk score, the version that uses BMI instead of a cholesterol test.
 * D'Agostino and others, Circulation 2008. Numbers from the study's own page:
 * https://www.framinghamheartstudy.org/fhs-risk-functions/cardiovascular-disease-10-year-risk/
 */
import { bmiOf, weightChange, type Answers, type Change } from "./answers.ts";

const MODEL = {
  man: { age: 3.11296, bmi: 0.79277, untreated: 1.85508, treated: 1.92672, smoker: 0.70953, diabetic: 0.5316, mean: 23.9388, free: 0.88431 },
  woman: { age: 2.72107, bmi: 0.51125, untreated: 2.81291, treated: 2.88267, smoker: 0.61868, diabetic: 0.77763, mean: 26.0145, free: 0.94833 },
};

/** People out of 100 expected to have a first heart or circulation problem within 10 years. */
export function heartRisk(a: Answers): number {
  const by = MODEL[a.sex];
  const sum =
    by.age * Math.log(a.age) +
    by.bmi * Math.log(bmiOf(a.height, a.weight)) +
    (a.medicine === "now" ? by.treated : by.untreated) * Math.log(a.systolic) +
    (a.smoker ? by.smoker : 0) +
    (a.diabetic ? by.diabetic : 0);
  return 100 * (1 - by.free ** Math.exp(sum - by.mean));
}

/** The same person with healthy numbers, to compare with. */
export const healthyTwin = (a: Answers): Answers => ({ ...a, weight: 22.5 * (a.height / 100) ** 2, systolic: 120, medicine: "never", smoker: false, diabetic: false });

export const GOOD_PRESSURE = 120;
export function heartChanges(a: Answers): Change[] {
  const changes: Change[] = [];
  if (a.smoker) changes.push({ id: "smoker", change: { smoker: false } });
  if (a.systolic >= 130) changes.push({ id: "systolic", change: { systolic: GOOD_PRESSURE } });
  return [...changes, ...weightChange(a)];
}
