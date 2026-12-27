/**
 * SCORED (Screening for Occult Renal Disease), by Heejung Bang and others, 2007.
 * Points from the questionnaire Weill Cornell published:
 * https://news.weill.cornell.edu/news/2008/02/simple-screening-questionnaire-for-kidney-disease-outperforms-current-clinical-practice-guidelines
 */
import type { Answers } from "./answers.ts";
import type { Part } from "./diabetes.ts";

export const KIDNEY_MOST = 12;

export const kidneyParts = (a: Answers): Part[] => [
  { name: "Age", points: a.age < 50 ? 0 : a.age < 60 ? 2 : a.age < 70 ? 3 : 4, most: 4 },
  { name: "Being female", points: a.sex === "woman" ? 1 : 0, most: 1 },
  { name: "Anaemia", points: a.anaemia ? 1 : 0, most: 1 },
  { name: "High blood pressure", points: a.highPressure ? 1 : 0, most: 1 },
  { name: "Diabetes", points: a.diabetic ? 1 : 0, most: 1 },
  { name: "Heart attack or stroke", points: a.heart.includes("attack") ? 1 : 0, most: 1 },
  { name: "Heart failure", points: a.heart.includes("failure") ? 1 : 0, most: 1 },
  { name: "Narrowed leg arteries", points: a.heart.includes("legs") ? 1 : 0, most: 1 },
  { name: "Protein in urine", points: a.protein ? 1 : 0, most: 1 },
];

export const kidneyScore = (a: Answers) => kidneyParts(a).reduce((sum, part) => sum + part.points, 0);
