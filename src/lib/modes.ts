import { Mode } from './types';

export const modes: Mode[] = [
  // Work
  {
    id: 'make-it-land',
    name: 'Make It Land',
    description: 'Sharpen the message so the key point is undeniable',
    category: 'work',
    promptSnippet: 'Sharpen this message so the key point is undeniable. Make every sentence earn its place. The reader should walk away knowing exactly what matters and why.',
  },
  {
    id: 'executive-voice',
    name: 'Executive Voice',
    description: 'Rewrite with authority and brevity',
    category: 'work',
    promptSnippet: 'Rewrite this with executive authority and brevity. Use confident, direct language. Cut anything that dilutes the message. This should sound like someone who leads.',
  },
  {
    id: 'cut-the-noise',
    name: 'Cut the Noise',
    description: 'Strip to only what matters',
    category: 'work',
    promptSnippet: 'Strip this down to only what matters. Remove filler, redundancy, and anything that doesn\'t add meaning. Every word should pull its weight.',
  },
  {
    id: 'more-convincing',
    name: 'More Convincing',
    description: 'Strengthen the argument and add persuasive force',
    category: 'work',
    promptSnippet: 'Make this more convincing. Strengthen the argument, add persuasive force, and make the reader feel compelled to agree or act. Use evidence-style reasoning and confident framing.',
  },
  {
    id: 'say-it-like-you-mean-it',
    name: 'Say It Like You Mean It',
    description: 'Remove hedging, soften nothing',
    category: 'work',
    promptSnippet: 'Remove all hedging, qualifiers, and soft language. Say it directly and with conviction. No "I think", no "maybe", no "sort of". Mean every word.',
  },
  // Fun
  {
    id: 'make-it-pop',
    name: 'Make It Pop',
    description: 'Add energy, rhythm, and punch',
    category: 'fun',
    promptSnippet: 'Add energy, rhythm, and punch to this writing. Make it vibrant and engaging. Use varied sentence lengths, strong verbs, and a sense of momentum.',
  },
  {
    id: 'dry-humor',
    name: 'Dry Humor',
    description: 'Inject subtle, deadpan wit',
    category: 'fun',
    promptSnippet: 'Rewrite this with dry, deadpan humor. The wit should be subtle — understated observations, dry asides, and a tone that never tries too hard to be funny.',
  },
  {
    id: 'spicy',
    name: 'Spicy',
    description: 'Turn up the heat — bold, provocative phrasing',
    category: 'fun',
    promptSnippet: 'Turn up the heat on this writing. Make it bold, provocative, and unapologetic. Push the phrasing to be sharper and more daring without losing the core message.',
  },
  {
    id: 'main-character-energy',
    name: 'Main Character Energy',
    description: 'Confident, magnetic, slightly dramatic',
    category: 'fun',
    promptSnippet: 'Rewrite this with main character energy — confident, magnetic, and slightly dramatic. The writer is the protagonist, and every line should feel like it belongs in a montage.',
  },
  {
    id: 'text-message-version',
    name: 'Text Message Version',
    description: 'Rewrite as a casual text — short, punchy, real',
    category: 'fun',
    promptSnippet: 'Rewrite this as a casual text message. Keep it short, punchy, and real. Use natural texting style — lowercase okay, abbreviations fine, emojis sparingly if they fit. Sound like a real person texting a friend.',
  },
];

export function getModeById(id: string): Mode | undefined {
  return modes.find((m) => m.id === id);
}
