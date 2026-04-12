'use client';

interface OutputDisplayProps {
  transformedText: string;
  isLoading: boolean;
}

export default function OutputDisplay({
  transformedText,
  isLoading,
}: OutputDisplayProps) {
  if (isLoading && !transformedText) {
    return (
      <div>
        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gray-400 mb-6">
          Rewriting…
        </div>
        <div className="space-y-4">
          <div className="shimmer-bar h-6 rounded-md w-[88%]" />
          <div className="shimmer-bar h-6 rounded-md w-[95%]" />
          <div className="shimmer-bar h-6 rounded-md w-[78%]" />
          <div className="shimmer-bar h-6 rounded-md w-[55%]" />
        </div>
      </div>
    );
  }

  if (!transformedText) {
    return (
      <div className="font-display text-[24px] leading-[1.55] text-gray-300 italic">
        Your sharper version will appear here.
      </div>
    );
  }

  return (
    <div className="font-display text-[24px] font-medium leading-[1.55] tracking-[-0.01em] whitespace-pre-wrap text-neutral-900 animate-fade-in">
      {transformedText}
      {isLoading && (
        <span className="inline-block ml-1 w-1.5 h-6 bg-neutral-900 animate-pulse rounded-sm align-middle" />
      )}
    </div>
  );
}
