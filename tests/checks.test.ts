import assert from "node:assert/strict";
import { test } from "node:test";
import { bmiOf, EXAMPLE, NOTHING, type Answers } from "../src/lib/answers.ts";
import { CHECKS, leftIn, outcomeOf, peopleIn, stepsOf } from "../src/lib/checks.ts";
import { diabetesParts, diabetesScore } from "../src/lib/diabetes.ts";
import { healthyTwin, heartRisk } from "../src/lib/heart.ts";
import { kidneyScore } from "../src/lib/kidneys.ts";

const [diabetes, heart, kidneys] = CHECKS;
const best: Answers = {
  age: 30, sex: "man", family: "none", height: 180, weight: 70, waist: 80, active: true, greens: true, medicine: "never",
  glucose: false, systolic: 115, smoker: false, diabetic: false, heart: [], highPressure: false, anaemia: false, protein: false,
};
const d = (change: Partial<Answers>) => diabetesScore({ ...best, ...change });
const k = (change: Partial<Answers>) => kidneyScore({ ...best, ...change });

test("diabetes: age, weight and waist limits", () => {
  assert.deepEqual([18, 44, 45, 54, 55, 64, 65, 90].map((age) => d({ age })), [0, 0, 2, 2, 3, 3, 4, 4]);
  // At 100 cm tall, the weight in kilograms is the BMI.
  assert.deepEqual([24.9, 25, 29.9, 30].map((weight) => d({ height: 100, weight })), [0, 1, 1, 3]);
  assert.equal(bmiOf(172, 84), 28.4);
  assert.deepEqual([93, 94, 102, 103].map((waist) => d({ waist })), [0, 3, 3, 4]);
  assert.deepEqual([79, 80, 88, 89].map((waist) => d({ sex: "woman", waist })), [0, 3, 3, 4]);
});

test("diabetes: the other questions, and 0 to 26 overall", () => {
  assert.deepEqual([d({ active: false }), d({ greens: false }), d({ glucose: true })], [2, 1, 5]);
  assert.deepEqual((["never", "before", "now"] as const).map((medicine) => d({ medicine })), [0, 2, 2]);
  assert.deepEqual((["none", "distant", "close"] as const).map((family) => d({ family })), [0, 3, 5]);
  const worst: Answers = { ...best, age: 70, sex: "woman", family: "close", height: 160, weight: 100, waist: 120, active: false, greens: false, medicine: "now", glucose: true };
  assert.equal(diabetesScore(worst), 26);
  for (const part of diabetesParts(worst)) assert.equal(part.points, part.most);
});

/** Worked out separately with the published hazard ratios, relative to the average person in the study. */
test("heart: matches the published formula", () => {
  const risk = (a: Answers, b: number[], mean: number, free: number) => {
    const x = [Math.log(a.age), Math.log(bmiOf(a.height, a.weight)), Math.log(a.systolic), +a.smoker, +a.diabetic];
    return 100 * (1 - Math.pow(free, Math.exp(x.reduce((sum, v, i) => sum + v * b[i], 0) - mean)));
  };
  const man: Answers = { ...EXAMPLE, diabetic: true, medicine: "now" };
  const woman: Answers = { ...man, sex: "woman", medicine: "before" };
  assert.ok(Math.abs(heartRisk(man) - risk(man, [3.11296, 0.79277, 1.92672, 0.70953, 0.5316], 23.9388, 0.88431)) < 1e-9);
  assert.ok(Math.abs(heartRisk(woman) - risk(woman, [2.72107, 0.51125, 2.81291, 0.61868, 0.77763], 26.0145, 0.94833)) < 1e-9);
});

test("heart: every risk factor raises it, and healthy numbers lower it", () => {
  for (const sex of ["man", "woman"] as const) {
    const base: Answers = { ...best, sex, age: 50 };
    for (const worse of [{ age: 60 }, { weight: 100 }, { systolic: 150 }, { smoker: true }, { diabetic: true }, { medicine: "now" as const }]) {
      assert.ok(heartRisk({ ...base, ...worse }) > heartRisk(base), `${sex} ${JSON.stringify(worse)}`);
    }
    assert.ok(heartRisk(healthyTwin({ ...EXAMPLE, sex })) < heartRisk({ ...EXAMPLE, sex }));
  }
});

test("kidneys: every point, and 0 to 12 overall", () => {
  assert.deepEqual([49, 50, 59, 60, 69, 70].map((age) => k({ age })), [0, 2, 2, 3, 3, 4]);
  for (const change of [{ sex: "woman" }, { anaemia: true }, { highPressure: true }, { diabetic: true }, { heart: ["attack"] }, { heart: ["failure"] }, { heart: ["legs"] }, { protein: true }] as Partial<Answers>[]) {
    assert.equal(k(change), 1, JSON.stringify(change));
  }
  assert.equal(k({ heart: ["angina"] }), 0);
  assert.equal(k({ age: 80, sex: "woman", anaemia: true, highPressure: true, diabetic: true, heart: ["attack", "angina", "failure", "legs"], protein: true }), 12);
});

test("levels change where the sources say", () => {
  const name = (check: typeof diabetes, value: number) => outcomeOf({ ...check, value: () => value }, best).level.name;
  assert.deepEqual([0, 14, 15, 20, 21, 26].map((v) => name(diabetes, v)), ["Low to moderate", "Low to moderate", "High", "High", "Very high", "Very high"]);
  assert.deepEqual([0, 9, 10, 19, 20, 90].map((v) => name(heart, v)), ["Low", "Low", "Medium", "Medium", "High", "High"]);
  assert.deepEqual([0, 3, 4, 12].map((v) => name(kidneys, v)), ["Low", "Low", "High", "High"]);
  for (const check of CHECKS) assert.equal(check.levels.reduce((sum, level) => sum + level.wide, 0), check.scale.most);
  assert.equal(peopleIn(heart, outcomeOf({ ...heart, value: () => 0 }, best)), "Fewer than 1");
});

test("people a check isn't for are told so", () => {
  assert.ok(diabetes.blocked({ ...NOTHING, diabetic: true }));
  assert.deepEqual([29, 30, 74, 75].map((age) => heart.blocked({ ...NOTHING, age }) === null), [false, true, true, false]);
  assert.ok(heart.blocked({ ...NOTHING, heart: ["angina"] }));
  for (const check of CHECKS) assert.equal(check.blocked(NOTHING), null);
});

test("a low result still mentions what needs a doctor", () => {
  assert.ok(diabetes.even?.({ ...best, glucose: true }));
  for (const change of [{ highPressure: true }, { diabetic: true }, { heart: ["angina"] }, { protein: true }] as Partial<Answers>[]) assert.ok(kidneys.even?.({ ...best, ...change }));
  for (const change of [{ systolic: 140 }, { diabetic: true }, { smoker: true }] as Partial<Answers>[]) assert.ok(heart.even?.({ ...best, ...change }));
  assert.equal(heart.even?.(best), null);
  assert.equal(kidneys.even?.(best), null);
});

test("answers carry over between checks", () => {
  assert.deepEqual(CHECKS.map((check) => leftIn(check, NOTHING)), [10, 9, 7]);
  const afterDiabetes = { ...NOTHING, ...Object.fromEntries(diabetes.asks.map((field) => [field, EXAMPLE[field]])) };
  assert.deepEqual(CHECKS.map((check) => leftIn(check, afterDiabetes)), [0, 4, 5]);
  assert.deepEqual(CHECKS.map((check) => leftIn(check, EXAMPLE)), [0, 0, 0]);
});

test("no suggested step makes things worse", () => {
  for (const sex of ["man", "woman"] as const) for (let waist = 60; waist <= 150; waist += 3) for (let weight = 45; weight <= 160; weight += 5) for (const systolic of [100, 130, 180]) {
    const person: Answers = { ...EXAMPLE, sex, waist, weight, systolic };
    for (const step of stepsOf(diabetes, person)) assert.ok(step.saves > 0, `${step.id} ${sex} ${waist} ${weight}`);
    for (const step of stepsOf(heart, person)) assert.ok(step.saves >= 0, `${step.id} ${sex} ${weight} ${systolic}`);
  }
  for (const check of CHECKS) assert.deepEqual(stepsOf(check, best), []);
});
