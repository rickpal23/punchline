'use client';

import { modes } from '@/lib/modes';

interface ModeSelectorProps {
  selected: string;
  onSelect: (modeId: string) => void;
}

export default function ModeSelector({ selected, onSelect }: ModeSelectorProps) {
  const workModes = modes.filter((m) => m.category === 'work');
  const funModes = modes.filter((m) => m.category === 'fun');

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Work</h3>
        <div className="flex flex-wrap gap-2">
          {workModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onSelect(mode.id)}
              title={mode.description}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                selected === mode.id
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {mode.name}
            </button>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">Fun</h3>
        <div className="flex flex-wrap gap-2">
          {funModes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onSelect(mode.id)}
              title={mode.description}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                selected === mode.id
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {mode.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
