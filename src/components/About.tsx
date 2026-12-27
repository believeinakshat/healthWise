import type { Check } from "@/lib/checks";
import { Source } from "./Source";

const NHS = "https://www.nhs.uk/conditions";

const SIGNS = {
  diabetes: {
    lead: "See a doctor if you:",
    see: ["feel very thirsty or very tired", "pee more than usual", "lose weight without trying", "have blurred vision, or cuts and wounds that heal slowly"],
    urgent: "if you're also confused, very sleepy, vomiting or breathing fast and deeply, or your breath smells fruity. This can be a life-threatening problem called diabetic ketoacidosis.",
    from: <><Source href={`${NHS}/type-2-diabetes/symptoms/`}>type 2 diabetes</Source> and <Source href={`${NHS}/diabetic-ketoacidosis/`}>ketoacidosis</Source></>,
  },
  heart: {
    lead: "Get medical advice today if you:",
    see: ["have chest pain that comes and goes", "are suddenly more short of breath than usual", "often get headaches or blurred vision"],
    urgent: "for signs of a heart attack or stroke: chest pain that feels tight or spreads to your arm, neck or jaw, serious trouble breathing, a drooping face, a weak arm, or slurred speech. If stroke signs go away, still get help.",
    from: <><Source href={`${NHS}/heart-attack/`}>heart attack</Source>, <Source href={`${NHS}/stroke/symptoms/`}>stroke</Source> and <Source href={`${NHS}/high-blood-pressure/`}>high blood pressure</Source></>,
  },
  kidneys: {
    lead: "See a doctor if you:",
    see: ["have swollen ankles, feet or hands", "have blood in your pee, or pee more often, especially at night", "feel very tired or short of breath", "lose weight or don't feel like eating"],
    urgent: "if you have serious trouble breathing.",
    from: <Source href={`${NHS}/kidney-disease/diagnosis/`}>kidney disease</Source>,
  },
};

const METHOD = {
  diabetes: <>
    <p className="mt-3">It uses the Finnish Diabetes Risk Score (FINDRISC), created by Jaana Lindström and Jaakko Tuomilehto. The points and risk levels are the ones published by the <Source href="https://canadiantaskforce.ca/tools-resources/type-2-diabetes-2/type-2-diabetes-clinician-findrisc/">Canadian Task Force on Preventive Health Care</Source>.</p>
    <p className="mt-3"><strong>Background matters.</strong> Some people get type 2 diabetes at a lower weight. If your family is Asian, Middle Eastern, Black African or African-Caribbean, the <Source href={`${NHS}/obesity/`}>NHS counts a BMI of 23 as overweight</Source>, not 25. This score doesn&apos;t adjust for that.</p>
  </>,
  heart: <>
    <p className="mt-3">It uses the <Source href="https://www.framinghamheartstudy.org/fhs-risk-functions/cardiovascular-disease-10-year-risk/">Framingham Heart Study&apos;s 2008 risk score</Source>, in the version that needs no blood test. It covers heart attack, angina, stroke, heart failure and narrowed leg arteries. The low, medium and high levels follow <Source href="https://www2.gov.bc.ca/assets/gov/health/about-bc-s-health-care-system/bc-guidelines/cvd_appendix_b.pdf">British Columbia&apos;s guideline</Source>.</p>
    <p className="mt-3"><strong>Doctors can do better.</strong> The study&apos;s team now recommends a newer calculator that also uses your cholesterol, so ask about that test.</p>
  </>,
  kidneys: <>
    <p className="mt-3">It uses SCORED, a questionnaire by Heejung Bang and others, as published by <Source href="https://news.weill.cornell.edu/news/2008/02/simple-screening-questionnaire-for-kidney-disease-outperforms-current-clinical-practice-guidelines">Weill Cornell Medicine</Source>. Chronic kidney disease means the kidneys don&apos;t work as well as they should over a long time. It often has no symptoms early on, so this check looks for signs you may already have it. It doesn&apos;t predict the future.</p>
    <p className="mt-3"><strong>Some people need regular tests anyway.</strong> The <Source href={`${NHS}/kidney-disease/diagnosis/`}>NHS recommends them</Source> if you have high blood pressure, diabetes, heart disease or a family history of serious kidney disease, whatever your score.</p>
  </>,
};

/** Warning signs, and where the active check comes from. */
export function About({ id }: { id: Check["id"] }) {
  const signs = SIGNS[id];
  return (
    <div className="mt-6 grid items-start gap-6 lg:grid-cols-2">
      <section className="clay" aria-labelledby="signs">
        <h2 id="signs" className="scroll-mt-6">Already feeling unwell?</h2>
        <p className="mt-3">These checks are for people who feel well, so don&apos;t wait for a score. {signs.lead}</p>
        <ul className="dots">{signs.see.map((sign) => <li key={sign}>{sign}</li>)}</ul>
        <p className="urgent"><strong>Get emergency help now</strong> {signs.urgent}</p>
        <p className="mt-4 text-(--muted)">Source: NHS pages on {signs.from}.</p>
      </section>

      <section className="clay" aria-labelledby="method">
        <h2 id="method">Where this check comes from</h2>
        {METHOD[id]}
        <p className="mt-3">HealthWise is independent, and none of these groups have endorsed it.</p>
      </section>
    </div>
  );
}
