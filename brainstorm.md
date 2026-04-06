# Punchline

## What are you building?
Punchline is a fast, beautifully designed writing tool that helps people make their words hit harder. It is for anyone writing emails, Slack messages, posts, texts, or drafts who wants their writing to be clearer, sharper, more persuasive, or more fun, without starting over from scratch.

## Project type
MVP / customer-facing product / learning project

## MVP Features
- Large, clean input box for text
- Curated set of transformation modes (work + fun)
- Instant rewritten output based on selected mode
- Simple intensity control (Low / Medium / High)
- Clear output display with strong typography
- One-click copy to clipboard
- “Try another angle” (regenerate within same mode)
- “Refine this” (use output as new input)
- Stacked view of original and transformed text
- Lightweight history of recent transformations (stored locally)

## Transformation Modes (MVP)

### Work-focused
- Make It Land
- Executive Voice
- Cut the Noise
- More Convincing
- Say It Like You Mean It

### Fun / creative
- Make It Pop
- Dry Humor
- Spicy
- Main Character Energy
- Text Message Version

## Nice-to-have (if time allows)
- Example prompts for empty state (tap to try)

## Future Ideas (v2, v3)
- Chain transformations (e.g., Make It Land → Spicy)
- Generate from scratch (“Describe what you want to say”)
- Multiple outputs per mode (choose your favorite)
- Save favorites or pin best transformations
- Context-aware presets (email, Slack, LinkedIn)
- Personal tone profile that learns preferences
- Search and filter within history

## Out of Scope
- Full document editing or collaboration
- Grammar correction as the primary use case
- File uploads (Word, PDF, etc.)
- User accounts, login, or cloud sync
- Team features or sharing
- Complex prompt customization UI
- Advanced formatting tools

## Design & Style
Punchline should feel premium, calm, and highly intentional.
- Minimal, spacious layout
- Strong typography hierarchy
- Soft, subtle motion
- Very limited color palette with one accent color
- Clean surfaces, no heavy borders
- Focus on content, not UI

It should feel like a high-end creative instrument, not a generic AI tool.

## Tech Stack
- Language: TypeScript
- Framework: Next.js
- Database: Local browser storage for MVP history
- Hosting: Claude recommends (likely Vercel)
- Auth: None for MVP

### Already set up
- Claude Code
- Anthropic API key
- GitHub (recommended)

## Other Engineering Requirements
- Fast, responsive feel
- Desktop-first polish
- Modular structure for adding modes
- Simple, maintainable prompt system
- Avoid over-engineering

## Jobs to Be Done

### Core
Help me quickly turn something that feels off into something that lands, so I can send it with confidence.

### Functional
- Make writing clearer, sharper, or shorter
- Turn rough ideas into strong drafts
- Show better ways to say the same thing

### Emotional
- Reduce hesitation
- Help me feel confident

### Social
- Help me sound credible and intentional
- Help my message get a response

## Claude's Autonomy
- Database schema design
- API endpoint design
- Component/file structure
- Styling and visual details
- Error handling approach
- Testing strategy

## One-line Product Principle
Punchline is not about fixing writing. It’s about making it land.