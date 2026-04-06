# Punchline — Project Spec

> Punchline is not about fixing writing. It's about making it land.

## Overview

Punchline is a fast, beautifully designed writing tool that helps people make their words hit harder. Paste in text, pick a transformation mode, and get back a rewritten version that's clearer, sharper, more persuasive, or more fun — without starting over from scratch.

**Target users:** Anyone writing emails, Slack messages, posts, texts, or drafts who wants their writing to land better.

**Project type:** MVP / customer-facing product

---

## Architecture

### Tech Stack

| Layer       | Choice                          |
| ----------- | ------------------------------- |
| Language    | TypeScript                      |
| Framework   | Next.js (App Router)            |
| AI          | Anthropic Claude API            |
| Storage     | Browser localStorage            |
| Hosting     | Vercel                          |
| Auth        | None (MVP)                      |

### Project Structure

```
src/
  app/
    layout.tsx            # Root layout, fonts, global styles
    page.tsx              # Main (and only) page
    api/
      transform/
        route.ts          # POST endpoint — sends text + mode + intensity to Claude
  components/
    TextInput.tsx          # Large input textarea
    ModeSelector.tsx       # Grid of transformation mode buttons
    IntensityControl.tsx   # Low / Medium / High toggle
    OutputDisplay.tsx      # Transformed text with typography
    HistoryPanel.tsx       # Recent transformations sidebar/drawer
    CopyButton.tsx         # One-click copy to clipboard
  lib/
    modes.ts              # Mode definitions (name, description, prompt snippet)
    prompts.ts            # Prompt builder: assembles system/user prompts from mode + intensity
    history.ts            # localStorage read/write helpers for history
    types.ts              # Shared TypeScript types
  styles/
    globals.css           # Global styles, CSS variables, typography scale
```

### Data Flow

1. User types or pastes text into `TextInput`.
2. User selects a mode from `ModeSelector` and an intensity from `IntensityControl`.
3. On submit, the client POSTs `{ text, mode, intensity }` to `/api/transform`.
4. The API route builds a prompt using `prompts.ts`, calls the Anthropic Claude API, and streams the response back.
5. `OutputDisplay` renders the result with a stacked view (original above, transformed below).
6. The transformation is saved to localStorage via `history.ts`.

---

## Features (MVP)

### Core UI

- **Large, clean input box** — autofocusing textarea, generous sizing, placeholder with example text.
- **Mode selector** — curated grid of mode buttons, split into Work and Fun sections.
- **Intensity control** — three-state toggle: Low / Medium / High. Affects how aggressively the text is rewritten.
- **Output display** — stacked view showing original and transformed text with strong typography.
- **Copy button** — one-click copy of the transformed output to clipboard.

### Actions

- **Try another angle** — regenerate within the same mode/intensity (re-calls the API).
- **Refine this** — use the current output as the new input for another pass.

### History

- Lightweight list of recent transformations stored in localStorage.
- Each entry stores: original text, transformed text, mode, intensity, timestamp.
- Displayed in a collapsible sidebar or drawer.

### Nice-to-have (if time allows)

- Example prompts for empty state (tap to try).

---

## Transformation Modes

Each mode has a name, a short user-facing description, and a prompt snippet used to instruct Claude.

### Work-focused

| Mode                  | Intent                                              |
| --------------------- | --------------------------------------------------- |
| Make It Land          | Sharpen the message so the key point is undeniable   |
| Executive Voice       | Rewrite with authority and brevity                   |
| Cut the Noise         | Strip to only what matters                           |
| More Convincing       | Strengthen the argument and add persuasive force     |
| Say It Like You Mean It | Remove hedging, soften nothing                     |

### Fun / Creative

| Mode                  | Intent                                              |
| --------------------- | --------------------------------------------------- |
| Make It Pop           | Add energy, rhythm, and punch                        |
| Dry Humor             | Inject subtle, deadpan wit                           |
| Spicy                 | Turn up the heat — bold, provocative phrasing        |
| Main Character Energy | Confident, magnetic, slightly dramatic               |
| Text Message Version  | Rewrite as a casual text — short, punchy, real       |

---

## Intensity Levels

| Level  | Behavior                                                        |
| ------ | --------------------------------------------------------------- |
| Low    | Light touch — preserve most of the original structure and voice  |
| Medium | Noticeable rewrite — clearer structure, stronger word choices    |
| High   | Full transformation — the meaning stays, the words are all new  |

---

## API Design

### `POST /api/transform`

**Request:**

```json
{
  "text": "string — the user's input text",
  "mode": "string — mode identifier (e.g. 'make-it-land')",
  "intensity": "'low' | 'medium' | 'high'"
}
```

**Response:** Streamed text (content-type: `text/event-stream`).

**Prompt strategy:** The system prompt sets the role and intensity level. The user message contains the text to transform. Each mode contributes a specific instruction snippet via `modes.ts`. The prompt builder in `prompts.ts` assembles these pieces. Prompts should be short, direct, and avoid meta-commentary in the output (no "Here's your rewritten text:").

---

## Design System

Punchline should feel premium, calm, and highly intentional — like a high-end creative instrument, not a generic AI tool.

### Principles

- Minimal, spacious layout
- Strong typography hierarchy (large input/output text, smaller UI chrome)
- Soft, subtle motion (transitions on mode selection, output appearance)
- Very limited color palette with one accent color
- Clean surfaces — no heavy borders, no visual clutter
- Content is the hero, not the UI

### Typography

- Use a clean sans-serif for UI elements.
- Use a slightly more expressive font (or heavier weight) for the transformed output to give it presence.

### Layout

- Desktop-first, single-page layout.
- Input area on the left or top; output on the right or below.
- Mode selector and intensity control between input and output.
- History accessible via a sidebar toggle or bottom drawer.

---

## Engineering Requirements

- **Performance:** Fast, responsive feel. Stream the API response so text appears progressively.
- **Modularity:** Adding a new mode should only require adding an entry to `modes.ts`.
- **Prompt system:** Simple and maintainable. One builder function, no complex chains.
- **Code quality:** Clean, readable TypeScript. Avoid over-engineering.
- **Desktop-first:** Polish for desktop viewports. Mobile should work but is not the priority.

---

## Out of Scope (MVP)

- Full document editing or collaboration
- Grammar correction as the primary use case
- File uploads (Word, PDF, etc.)
- User accounts, login, or cloud sync
- Team features or sharing
- Complex prompt customization UI
- Advanced formatting tools
- Chained transformations
- Multiple output variants per request

---

## Future Ideas (v2+)

- Chain transformations (e.g., Make It Land -> Spicy)
- Generate from scratch ("Describe what you want to say")
- Multiple outputs per mode (choose your favorite)
- Save favorites or pin best transformations
- Context-aware presets (email, Slack, LinkedIn)
- Personal tone profile that learns preferences
- Search and filter within history
