'use client';

import { Intensity } from '@/lib/types';

interface IntensityControlProps {
  value: Intensity;
  onChange: (intensity: Intensity) => void;
}

const levels: { value: Intensity; label: string }[] = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export default function IntensityControl({ value, onChange }: IntensityControlProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Intensity</span>
      <div className="flex bg-gray-100 rounded-lg p-1">
        {levels.map((level) => (
          <button
            key={level.value}
            onClick={() => onChange(level.value)}
            className={`px-4 py-1.5 text-sm font-medium rounded-md transition-all cursor-pointer ${
              value === level.value
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {level.label}
          </button>
        ))}
      </div>
    </div>
  );
}
