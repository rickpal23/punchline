'use client';

import { useState, useCallback, useEffect } from 'react';
import TextInput from '@/components/TextInput';
import ModeSelector from '@/components/ModeSelector';
import IntensityControl from '@/components/IntensityControl';
import OutputDisplay from '@/components/OutputDisplay';
import CopyButton from '@/components/CopyButton';
import HistoryPanel from '@/components/HistoryPanel';
import { Intensity, HistoryEntry } from '@/lib/types';
import { getModeById } from '@/lib/modes';
import { getHistory, addToHistory, clearHistory } from '@/lib/history';

export default function Home() {
  const [text, setText] = useState('');
  const [mode, setMode] = useState('make-it-land');
  const [intensity, setIntensity] = useState<Intensity>('medium');
  const [output, setOutput] = useState('');
  const [originalSnapshot, setOriginalSnapshot] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleTransform = useCallback(async () => {
    if (!text.trim() || isLoading) return;

    setIsLoading(true);
    setOutput('');
    setOriginalSnapshot(text);

    try {
      const response = await fetch('/api/transform', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, mode, intensity }),
      });

      if (!response.ok) throw new Error('Transform failed');

      const reader = response.body?.getReader();
      if (!reader) throw new Error('No reader');

      const decoder = new TextDecoder();
      let fullText = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') break;
            try {
              const parsed = JSON.parse(data);
              fullText += parsed;
              setOutput(fullText);
            } catch {
              // skip malformed chunks
            }
          }
        }
      }

      const modeConfig = getModeById(mode);
      const entry: HistoryEntry = {
        id: crypto.randomUUID(),
        originalText: text,
        transformedText: fullText,
        mode,
        modeName: modeConfig?.name ?? mode,
        intensity,
        timestamp: Date.now(),
      };
      addToHistory(entry);
      setHistory(getHistory());
    } catch (error) {
      console.error('Transform error:', error);
    } finally {
      setIsLoading(false);
    }
  }, [text, mode, intensity, isLoading]);

  const handleRefine = () => {
    setText(output);
    setOutput('');
    setOriginalSnapshot('');
  };

  const handleHistorySelect = (entry: HistoryEntry) => {
    setText(entry.originalText);
    setOutput(entry.transformedText);
    setOriginalSnapshot(entry.originalText);
    setMode(entry.mode);
    setIntensity(entry.intensity);
    setShowHistory(false);
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      <header className="border-b border-gray-100 bg-white/80 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold tracking-tight text-gray-900">Punchline</h1>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
          >
            History
          </button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-10 space-y-8">
        <TextInput value={text} onChange={setText} disabled={isLoading} />

        <div className="flex flex-wrap items-start justify-between gap-4">
          <ModeSelector selected={mode} onSelect={setMode} />
          <IntensityControl value={intensity} onChange={setIntensity} />
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleTransform}
            disabled={!text.trim() || isLoading}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-violet-600 rounded-lg hover:bg-violet-700 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-sm"
          >
            {isLoading ? 'Transforming...' : 'Transform'}
          </button>

          {output && !isLoading && (
            <>
              <button
                onClick={handleTransform}
                className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all cursor-pointer"
              >
                Try another angle
              </button>
              <button
                onClick={handleRefine}
                className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all cursor-pointer"
              >
                Refine this
              </button>
              <CopyButton text={output} />
            </>
          )}
        </div>

        <OutputDisplay
          originalText={originalSnapshot}
          transformedText={output}
          isLoading={isLoading}
        />
      </main>

      {showHistory && (
        <HistoryPanel
          entries={history}
          onSelect={handleHistorySelect}
          onClear={handleClearHistory}
          onClose={() => setShowHistory(false)}
        />
      )}
    </div>
  );
}
