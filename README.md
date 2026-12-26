<img src="docs/believe-in-akshat.svg" alt="Believe in Akshat" width="96">

# HealthWise

A prototype web page that takes someone's medical history and symptoms, explains the symptoms in plain words and suggests what to do next. Built with Next.js 15, TypeScript, Tailwind CSS, Genkit and Gemini 2.0 Flash.

> Prototype, not medical advice. The risk level it shows is a placeholder based on keywords and text length. No trained medical model is used.

## Run it

Needs Node.js 20 or newer and a Google AI key for Gemini. Put it in a file named `.env` as `GOOGLE_GENAI_API_KEY=your-key`. That file is never uploaded.

```
npm install
npm run dev         # http://localhost:9002
npm run typecheck
```

## Project layout

| Path | What it holds |
|---|---|
| `src/app/` | The page and its colours |
| `src/components/` | The form and the results. `ui/` holds ready-made shadcn/ui parts. |
| `src/ai/flows/` | The two Gemini steps: explaining symptoms and writing suggestions |
| `src/services/mysql.ts` | Placeholder for saving results |
| `docs/` | The logo and the original brief |

## License

[MIT](LICENSE)
