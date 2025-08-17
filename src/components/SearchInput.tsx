import React from "react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  onSearch?: () => void;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder,
  onKeyDown,
  onSearch,
}) => (
  <div className="relative w-full mb-10 flex justify-center">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
      className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-5 h-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 1110.5 3a7.5 7.5 0 016.15 13.65z"
      />
    </svg>

    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder || "Поиск..."}
      onKeyDown={onKeyDown}
      className="w-full pr-28 pl-12 py-4 rounded-lg bg-zinc-800 text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500"
    />

    {onSearch && (
      <button
        onClick={onSearch}
        className="absolute right-1 top-1/2 -translate-y-1/2 px-6 py-2 bg-zinc-500/50 hover:bg-zinc-600 text-zinc-100 font-medium rounded-md transition-all duration-150 active:scale-95"
      >
        Поиск
      </button>
    )}
  </div>
);
