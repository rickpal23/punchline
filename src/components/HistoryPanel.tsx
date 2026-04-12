'use client';

import { HistoryEntry } from '@/lib/types';
import { getModeById } from '@/lib/modes';

interface HistoryPanelProps {
  entries: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onClear: () => void;
  onClose: () => void;
}

export default function HistoryPanel({ entries, onSelect, onClear, onClose }: HistoryPanelProps) {
  return (
    <div className="fixed inset-y-0 right-0 w-96 bg-white border-l border-gray-200 shadow-xl z-50 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <h2 className="text-sm font-semibold text-gray-900">History</h2>
        <div className="flex gap-2">
          {entries.length > 0 && (
            <button
              onClick={onClear}
              className="text-xs text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
            >
              Clear all
            </button>
          )}
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M6 6l8 8M14 6l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {entries.length === 0 ? (
          <p className="p-4 text-sm text-gray-400 text-center">No transformations yet.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {entries.map((entry) => {
              const mode = getModeById(entry.mode);
              return (
                <button
                  key={entry.id}
                  onClick={() => onSelect(entry)}
                  className="w-full text-left p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-neutral-900">
                      {mode?.name ?? entry.modeName}
                    </span>
                    <span className="text-xs text-gray-400 capitalize">{entry.intensity}</span>
                    <span className="text-xs text-gray-300 ml-auto">
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">{entry.originalText}</p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
