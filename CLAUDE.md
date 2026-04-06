# Punchline

A writing tool that makes words hit harder. Paste text, pick a transformation mode and intensity, get back a sharper version.

## Tech Stack

- TypeScript, Next.js (App Router), Anthropic Claude API
- Browser localStorage for history, Vercel for hosting, no auth (MVP)

## Project Structure

```
src/
  app/
    layout.tsx              # Root layout, fonts, global styles
    page.tsx                # Main (only) page
    api/transform/route.ts  # POST endpoint — text + mode + intensity → Claude
  components/               # TextInput, ModeSelector, IntensityControl, OutputDisplay, HistoryPanel, CopyButton
  lib/
    modes.ts                # Mode definitions (name, description, prompt snippet)
    prompts.ts              # Prompt builder: assembles system/user prompts from mode + intensity
    history.ts              # localStorage helpers
    types.ts                # Shared types
  styles/
    globals.css             # Global styles, CSS variables, typography
```

## Key Patterns

- **Streaming:** API route streams Claude response via `text/event-stream`. Output renders progressively.
- **Modularity:** Adding a mode = adding an entry to `modes.ts`. No other changes needed.
- **Prompt system:** Simple builder in `prompts.ts`. System prompt sets role + intensity, user message has the text. No meta-commentary in output.
- **Data flow:** Client POSTs `{ text, mode, intensity }` to `/api/transform`. Result displayed in stacked view (original above, transformed below). Saved to localStorage.

## Modes

Work: Make It Land, Executive Voice, Cut the Noise, More Convincing, Say It Like You Mean It
Fun: Make It Pop, Dry Humor, Spicy, Main Character Energy, Text Message Version

Intensity: Low (light touch) / Medium (noticeable rewrite) / High (full transformation)

## Design

- Premium, calm, minimal — content is the hero
- Desktop-first, single page
- Clean sans-serif for UI, expressive/heavier weight for transformed output
- Limited color palette with one accent color
- Soft, subtle transitions

## Commands

```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run lint      # Lint
```
