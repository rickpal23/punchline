'use client';

interface TextInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

export default function TextInput({ value, onChange, disabled }: TextInputProps) {
  return (
    <textarea
      autoFocus
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      placeholder="Paste your text here — an email, a message, a post, anything you want to hit harder."
      className="w-full min-h-[200px] p-6 text-lg leading-relaxed bg-white border border-gray-200 rounded-xl resize-y focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent placeholder:text-gray-400 disabled:opacity-50 transition-shadow"
    />
  );
}
