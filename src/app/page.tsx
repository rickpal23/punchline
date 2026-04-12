'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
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
  const [isLoading, setIsLoading] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleTransform = useCallback(async () => {
    if (!text.trim()) return;

    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoading(true);
    setOutput('');

    try {
      const response = await fetch('/api/transform', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, mode, intensity }),
        signal: controller.signal,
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
              if (abortRef.current === controller) setOutput(fullText);
            } catch {
              // skip malformed chunks
            }
          }
        }
      }

      if (abortRef.current !== controller) return;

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
      if ((error as Error).name !== 'AbortError') {
        console.error('Transform error:', error);
      }
    } finally {
      if (abortRef.current === controller) setIsLoading(false);
    }
  }, [text, mode, intensity]);

  const handleTransformRef = useRef(handleTransform);
  useEffect(() => {
    handleTransformRef.current = handleTransform;
  });

  useEffect(() => {
    if (!text.trim()) return;
    const timer = setTimeout(() => {
      handleTransformRef.current();
    }, 1500);
    return () => clearTimeout(timer);
  }, [text, mode, intensity]);

  const handleHistorySelect = (entry: HistoryEntry) => {
    setText(entry.originalText);
    setOutput(entry.transformedText);
    setMode(entry.mode);
    setIntensity(entry.intensity);
    setShowHistory(false);
  };

  const handleClearHistory = () => {
    clearHistory();
    setHistory([]);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7]">
      <header className="border-b border-gray-200/70 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-8 py-4 flex items-center justify-between">
          <h1 className="font-display text-2xl font-medium tracking-[-0.02em] text-neutral-900">Punchline</h1>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors cursor-pointer"
          >
            History
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-8 py-6 sm:py-12 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          <div className="p-6 md:p-12 min-h-[200px] md:min-h-0 bg-white border border-gray-200 rounded-2xl shadow-sm">
            <TextInput value={text} onChange={setText} disabled={isLoading} />
          </div>
          <div className="p-6 md:p-12 min-h-[200px] md:min-h-0 bg-white border border-gray-200/70 rounded-2xl shadow-[0_8px_28px_-12px_rgba(15,15,15,0.12)] ring-1 ring-black/[0.03]">
            <OutputDisplay transformedText={output} isLoading={isLoading} />
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-6">
          <ModeSelector selected={mode} onSelect={setMode} />
          <IntensityControl value={intensity} onChange={setIntensity} />
        </div>

        {output && !isLoading && (
          <div className="flex gap-3">
            <button
              onClick={handleTransform}
              className="px-5 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-all cursor-pointer"
            >
              Try another angle
            </button>
            <CopyButton text={output} />
          </div>
        )}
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
