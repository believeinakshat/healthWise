<img src="docs/believe-in-akshat.svg" alt="Believe in Akshat" width="96">

# HealthWise

**Know your risk before you feel it.** Three quick checks for type 2 diabetes, heart disease and stroke, and kidney disease. No blood test needed.

> General information, not a diagnosis or medical advice.

The idea, the steps, the colours and the tools: [how it was made](docs/how-it-was-made.md).

## The checks

| Check | Questions | Published method |
|---|---|---|
| Type 2 diabetes | 10 | Finnish Diabetes Risk Score, as published by the [Canadian Task Force on Preventive Health Care](https://canadiantaskforce.ca/tools-resources/type-2-diabetes-2/type-2-diabetes-clinician-findrisc/) |
| Heart and stroke | 9 | [Framingham general cardiovascular risk score](https://www.framinghamheartstudy.org/fhs-risk-functions/cardiovascular-disease-10-year-risk/) (2008), the version that needs no blood test |
| Chronic kidney disease | 7 | SCORED, as published by [Weill Cornell Medicine](https://news.weill.cornell.edu/news/2008/02/simple-screening-questionnaire-for-kidney-disease-outperforms-current-clinical-practice-guidelines) |

## Highlights

- **Answer once.** Answers carry over, so each new check only asks what's missing.
- **Risk you can see.** A bowl holds 100 beads, one for each person. The coloured ones are at risk.
- **Steps to try.** Press "stop smoking" or a lower weight and the result changes straight away.
- **Private.** Everything is worked out in the browser. Answers aren't saved or sent, and there's no AI or account.
- **Soft clay look** in light and dark themes, metric or imperial, and made for phones, keyboards and screen readers.

## Limits

These checks estimate risk. They can't diagnose anyone, and people with low scores can still get ill. They aren't meant for anyone under 18 or pregnant.

- **Diabetes:** [in Norway](https://pmc.ncbi.nlm.nih.gov/articles/PMC6887494/), about 14 in 100 people who scored 15 or more were on diabetes medicine within 10 years, far fewer than the published levels suggest.
- **Heart:** [in a study of 11,601 Americans](https://pubmed.ncbi.nlm.nih.gov/29045312/), its C-statistic was 0.75 for women and 0.67 for men, where 0.5 is guessing and 1 is perfect.
- **Kidneys:** [the original study](https://pubmed.ncbi.nlm.nih.gov/17325299/) caught about 9 in 10 people with kidney disease, but only about 1 in 5 people with a high score had it.
- The tests were built in Finland and the United States, and may be less accurate for people from other places and backgrounds.

## Run it

Needs Node.js 22 or newer.

```
npm install
npm run dev         # http://localhost:9002
npm test            # checks every point, formula and limit
npm run typecheck
npm run lint
```

`npm run export -- ../Portfolio/public/healthwise` builds plain files and copies them into another website. Adding `?card` to the address shows a small game instead of the full page, for embedding.

## Project layout

| Path | What it holds |
|---|---|
| `src/lib/answers.ts` | Everything the checks can ask |
| `src/lib/diabetes.ts`, `heart.ts`, `kidneys.ts` | The published scoring for each check |
| `src/lib/checks.ts` | What each check asks, who it's for, its risk levels and advice |
| `src/components/` | The questions, the beads, the result and the information below |
| `src/app/` | The page, its colours and the tab icon |
| `tests/` | Tests for the scoring |
| `scripts/` | The export |

Built with Next.js, React, TypeScript and Tailwind CSS. HealthWise is independent, and none of the groups behind these methods have endorsed it.

## License

[MIT](LICENSE)
