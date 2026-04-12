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
      className="w-full h-full min-h-[200px] md:min-h-[320px] text-[19px] leading-[1.75] tracking-[-0.005em] bg-transparent resize-none focus:outline-none placeholder:text-gray-300 disabled:opacity-50 text-gray-800"
    />
  );
}
