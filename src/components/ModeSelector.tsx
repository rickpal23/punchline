'use client';

import { modes } from '@/lib/modes';

interface ModeSelectorProps {
  selected: string;
  onSelect: (modeId: string) => void;
}

const workIds = ['make-it-land', 'executive-voice', 'cut-the-noise'];
const funIds = ['dry-humor', 'spicy', 'text-message-version'];

export default function ModeSelector({ selected, onSelect }: ModeSelectorProps) {
  const category: 'work' | 'fun' = workIds.includes(selected) ? 'work' : 'fun';
  const visibleIds = category === 'work' ? workIds : funIds;
  const visibleModes = visibleIds
    .map((id) => modes.find((m) => m.id === id))
    .filter((m): m is NonNullable<typeof m> => Boolean(m));

  const handleCategoryChange = (next: 'work' | 'fun') => {
    if (next === category) return;
    onSelect(next === 'work' ? workIds[0] : funIds[0]);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="inline-flex self-start bg-gray-100 rounded-full p-1">
        {(['work', 'fun'] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-5 py-1.5 text-sm font-medium rounded-full transition-all cursor-pointer capitalize ${
              category === cat
                ? 'bg-white text-neutral-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {visibleModes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onSelect(mode.id)}
            title={mode.description}
            className={`px-5 py-2 text-sm font-medium rounded-full transition-all cursor-pointer ${
              selected === mode.id
                ? 'bg-neutral-900 text-white shadow-sm'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {mode.name}
          </button>
        ))}
      </div>
    </div>
  );
}
