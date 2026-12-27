import { bmiOf, type Field, type Given } from "@/lib/answers";
import { Choice, Several, Slider } from "./fields";

const INCH = 2.54;
const POUND = 0.45359237;
const yesNo = [{ value: true, label: "Yes" }, { value: false, label: "No" }];
const feet = (inches: number) => `${Math.floor(inches / 12)} ft ${inches % 12} in`;

const GROUPS: { id: string; title: string; fields: Field[] }[] = [
  { id: "you", title: "About you", fields: ["age", "sex", "family", "heart", "diabetic"] },
  { id: "size", title: "Your measurements", fields: ["height", "weight", "waist"] },
  { id: "pressure", title: "Your blood pressure", fields: ["systolic", "medicine", "highPressure"] },
  { id: "life", title: "Your days and your health", fields: ["active", "greens", "smoker", "glucose", "anaemia", "protein"] },
];

interface Props {
  /** The questions to show. */
  asks: Field[];
  given: Given;
  set: (change: Partial<Given>) => void;
  metric: boolean;
  onUnits: () => void;
  prefix: string;
}

export function Questions({ asks, given, set, metric, onUnits, prefix }: Props) {
  const { height, weight, waist, systolic } = given;

  const ask = (field: Field) => {
    switch (field) {
      case "age":
        return <Slider label="Age" value={given.age} start={40} min={18} max={90} show={(age) => `${age} years`} onChange={(age) => set({ age })} />;
      case "sex":
        return <Choice question="What was your sex at birth?" hint="The tests score men and women differently." value={given.sex}
          options={[{ value: "man", label: "Male" }, { value: "woman", label: "Female" }]} onChange={(sex) => set({ sex })} />;
      case "family":
        return <Choice question="Has anyone in your family had diabetes?" hint="Type 1 or type 2. Count blood relatives only, and pick the closest one." value={given.family}
          options={[
            { value: "none", label: "No one" },
            { value: "distant", label: "Grandparent, aunt, uncle or first cousin" },
            { value: "close", label: "Parent, brother, sister or child" },
          ]} onChange={(family) => set({ family })} />;
      case "heart":
        return <Several question="Has a doctor ever said you had any of these?" hint="Choose all that apply." value={given.heart} none="None of these"
          options={[
            { value: "attack", label: "Heart attack or stroke" },
            { value: "angina", label: "Angina (chest pain from the heart) or a mini-stroke (TIA)" },
            { value: "failure", label: "Heart failure (the heart doesn't pump well enough)" },
            { value: "legs", label: "Narrowed leg arteries (peripheral arterial disease)" },
          ]} onChange={(heart) => set({ heart })} />;
      case "diabetic":
        return <Choice question="Do you have diabetes?" hint="Type 1 or type 2, even if it's under control." value={given.diabetic} options={yesNo} onChange={(diabetic) => set({ diabetic })} />;
      case "height":
        return metric
          ? <Slider label="Height" value={height === null ? null : Math.round(height)} start={168} min={130} max={210} show={(cm) => `${cm} cm`} onChange={(cm) => set({ height: cm })} />
          : <Slider label="Height" value={height === null ? null : Math.round(height / INCH)} start={66} min={51} max={83} show={feet} onChange={(inches) => set({ height: inches * INCH })} />;
      case "weight":
        return (
          <>
            {metric
              ? <Slider label="Weight" value={weight === null ? null : Math.round(weight)} start={70} min={35} max={200} show={(kg) => `${kg} kg`} onChange={(kg) => set({ weight: kg })} />
              : <Slider label="Weight" value={weight === null ? null : Math.round(weight / POUND)} start={154} min={77} max={441} show={(pounds) => `${pounds} lb`} onChange={(pounds) => set({ weight: pounds * POUND })} />}
            {height !== null && weight !== null && <p className="mt-3">Your body mass index (BMI) is <strong>{bmiOf(height, weight).toFixed(1)}</strong>. It compares your weight with your height.</p>}
          </>
        );
      case "waist":
        return metric
          ? <Slider label="Waist" hint="Measure below your ribs, usually level with your belly button." value={waist === null ? null : Math.round(waist)} start={85} min={55} max={160} show={(cm) => `${cm} cm`} onChange={(cm) => set({ waist: cm })} />
          : <Slider label="Waist" hint="Measure below your ribs, usually level with your belly button." value={waist === null ? null : Math.round((waist / INCH) * 2) / 2} start={33.5} min={22} max={63} step={0.5} show={(inches) => `${inches} in`} onChange={(inches) => set({ waist: inches * INCH })} />;
      case "systolic":
        return (
          <>
            <Slider label="Top blood pressure number" hint="The first, higher number (systolic), like 120 in 120/80. Don't know it? Get it measured at a clinic or with a home monitor. Please don't guess."
              value={systolic} start={120} min={90} max={200} show={(top) => String(top)} onChange={(top) => set({ systolic: top })} />
            {systolic !== null && systolic >= 180 && (
              <p className="urgent" role="alert">
                <strong>That&apos;s very high.</strong> Wait a minute and measure again. If it&apos;s still 180 or more, call a doctor today. Get emergency help now if you also have chest or back pain, shortness of breath, weakness, numbness, or a change in your sight or speech.
              </p>
            )}
          </>
        );
      case "medicine":
        return <Choice question="Have you ever taken medicine for high blood pressure regularly?" value={given.medicine}
          options={[{ value: "never", label: "Never" }, { value: "before", label: "In the past" }, { value: "now", label: "I take it now" }]} onChange={(medicine) => set({ medicine })} />;
      case "highPressure":
        return <Choice question="Do you have high blood pressure?" hint="Choose yes if medicine keeps it under control." value={given.highPressure} options={yesNo} onChange={(highPressure) => set({ highPressure })} />;
      case "active":
        return <Choice question="Are you active for more than 30 minutes every day?" hint="Work, walking and housework all count." value={given.active} options={yesNo} onChange={(active) => set({ active })} />;
      case "greens":
        return <Choice question="Do you eat fruit or vegetables every day?" value={given.greens} options={yesNo} onChange={(greens) => set({ greens })} />;
      case "smoker":
        return <Choice question="Do you smoke cigarettes now?" value={given.smoker} options={yesNo} onChange={(smoker) => set({ smoker })} />;
      case "glucose":
        return <Choice question="Has a test ever shown high blood sugar?" hint="At a check-up, during an illness or in pregnancy, for example." value={given.glucose} options={yesNo} onChange={(glucose) => set({ glucose })} />;
      case "anaemia":
        return <Choice question="Have you ever had anaemia?" hint="A blood test finds too few healthy red blood cells, often because of low iron. Choose no if you're not sure." value={given.anaemia} options={yesNo} onChange={(anaemia) => set({ anaemia })} />;
      case "protein":
        return <Choice question="Has a test ever found protein in your urine (pee)?" hint="It can be an early sign of kidney damage. Choose no if you're not sure." value={given.protein} options={yesNo} onChange={(protein) => set({ protein })} />;
    }
  };

  return GROUPS.map((group) => {
    const fields = group.fields.filter((field) => asks.includes(field));
    if (fields.length === 0) return null;
    const id = `${prefix}-${group.id}`;
    return (
      <section key={group.id} className="clay grid gap-8" aria-labelledby={id}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 id={id}>{group.title}</h3>
          {group.id === "size" && <button type="button" className="press" onClick={onUnits}>{metric ? "Use feet and pounds" : "Use centimetres and kilos"}</button>}
        </div>
        {fields.map((field) => <div key={field}>{ask(field)}</div>)}
      </section>
    );
  });
}
