'use client';

interface OutputDisplayProps {
  originalText: string;
  transformedText: string;
  isLoading: boolean;
}

export default function OutputDisplay({
  originalText,
  transformedText,
  isLoading,
}: OutputDisplayProps) {
  if (!transformedText && !isLoading) return null;

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">Original</h3>
        <div className="p-5 bg-gray-50 rounded-xl text-gray-500 text-base leading-relaxed whitespace-pre-wrap">
          {originalText}
        </div>
      </div>
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2">
          Transformed
          {isLoading && (
            <span className="inline-block ml-2 w-1.5 h-4 bg-violet-500 animate-pulse rounded-sm align-middle" />
          )}
        </h3>
        <div className="p-5 bg-white border border-gray-200 rounded-xl text-lg font-semibold leading-relaxed whitespace-pre-wrap text-gray-900">
          {transformedText}
        </div>
      </div>
    </div>
  );
}
