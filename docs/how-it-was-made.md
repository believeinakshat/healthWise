# How HealthWise was made

Know your risk before you feel it.

| | |
|---|---|
| First version | May 2025 |
| Rebuilt | December 2026 |
| Design language | Claymorphism |
| Made by | Akshat Sharma |

## The idea

Diabetes, heart disease and kidney disease can build up quietly for years. A few simple questions can tell you when it's worth seeing a doctor.

The result had to make sense to everyone, including people who hate percentages. So your risk is a bowl of 100 beads, one for each person like you.

## How it got here

1. **Started with AI.** The first version asked an AI model for health insights. Its risk percentages didn't come from a medical source.
2. **Threw that out.** Health advice needs a source you can check. So the AI went, and published medical scores took its place.
3. **Went from one check to three.** Type 2 diabetes first, then heart disease and stroke, then chronic kidney disease. Your answers carry over, so nobody types their age three times.
4. **Owned up to the limits.** Every score is less accurate for some people. The page says where, with the studies behind it.
5. **Met Sam.** Sam is made up. Change a habit and watch Sam's risk drop. It's easier to play with someone else's health than your own.

## Ideas that didn't make it

- **AI answers.** Nobody could check them, and your answers would have left your device.
- **Accounts and saved results.** Nothing is saved or sent, so there's nothing to leak.

## Colours and look

| Colour | Code | Used for |
|---|---|---|
| Navy | `#27425B` | Text and main button |
| Blue | `#5376D7` | Sliders and bars |
| Violet | `#A981F3` | Chosen buttons |
| Pink | `#F390C7` | Beads at risk |
| Mint | `#BBF1D1` | The other beads |
| Sand | `#F3E2B9` | Warnings |
| Magenta | `#FF00FF` | Thin edges only |

Soft clay shapes that sink in when you press them. The logo is a ribbon folded into a medical cross. Font: Manrope.

## Tools

- **Built with:** Next.js, React, TypeScript, Tailwind CSS
- **Medical scores:** FINDRISC, Framingham 2008, SCORED
- **AI assistant:** Claude Code

## Skills it took

Health research, Plain-language writing, UX design, Accessibility, Privacy by design.

## Good to know

- It estimates your risk. It can't diagnose you. That's a doctor's job.
- It isn't meant for anyone under 18 or pregnant.
- The scores were built in Finland and the United States, so they may fit other people less well.

## Credits

- [FINDRISC, Canadian Task Force](https://canadiantaskforce.ca/tools-resources/type-2-diabetes-2/type-2-diabetes-clinician-findrisc/)
- [Framingham Heart Study](https://www.framinghamheartstudy.org/fhs-risk-functions/cardiovascular-disease-10-year-risk/)
- [SCORED, Weill Cornell Medicine](https://news.weill.cornell.edu/news/2008/02/simple-screening-questionnaire-for-kidney-disease-outperforms-current-clinical-practice-guidelines)

---

[See this page on my portfolio](https://believeinakshat.vercel.app/made/index.html#healthwise). It's written from `src/made/projects.json` in the Portfolio repo, so change it there.
