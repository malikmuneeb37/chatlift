# ChatLift

A free, client-side tool for turning an AI conversation into something you can actually reuse: a summary, clean Markdown, JSON, or a "continue context" prompt for another chat.

Nothing is uploaded. Parsing and conversion run entirely in your browser and the result can be copied or downloaded.

## What it does

- Paste a conversation from ChatGPT, Claude, Gemini, DeepSeek, or another tool
- Detects the platform format and parses messages by role
- Shows message/word/character statistics
- Generates four output modes:
  - **Summary** — quick recap of the conversation
  - **Markdown** — readable, portable transcript
  - **JSON** — structured data for further processing
  - **Continue context** — prompt file for moving the conversation elsewhere
- Copy to clipboard or download the generated file
- Works as an installable PWA with a service worker

## Tech stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, static export) |
| UI | React 19, TypeScript, Tailwind CSS 4 |
| Tooling | ESLint 9 |
| Hosting | Any static host (Vercel, Netlify, GitHub Pages) |

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
```

The static site is written to `out/`.

## Project structure

```
src/
├── app/page.tsx              Landing page
├── app/privacy/page.tsx      Privacy policy
├── app/terms/page.tsx        Terms of use
├── components/ChatHandoff.tsx  Main tool UI
├── lib/chatParser.ts         Platform detection and message parsing
└── lib/converter.ts          Summary/Markdown/JSON/prompt generation
```
