import { useState, useEffect } from "react";

type Props = {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
};

const SearchBar = ({ value, onChange, placeholder = "Search" }: Props) => {
  const [input, setInput] = useState(value);
  useEffect(() => {
    setInput(value);
  }, [value]);
  useEffect(() => {
    const id = setTimeout(() => onChange(input), 250);
    return () => clearTimeout(id);
  }, [input, onChange]);
  return (
    <div className="flex items-center gap-2 w-full">
      <div className="relative flex-1 w-[667px]">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400  w-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        </span>
        <input
          className="w-full h-11 pl-10 pr-10 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-amber-500"
          value={input}
          placeholder={placeholder}
          onChange={(e) => setInput(e.target.value)}
        />
        {input && (
          <button
            aria-label="Clear search"
            onClick={() => {
              setInput("");
              onChange("");
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="w-5 h-5"
            >
              <path d="M18.3 5.71L12 12l6.3 6.29-1.41 1.42L10.59 13.4 4.29 19.7 2.88 18.29 9.17 12 2.88 5.71 4.29 4.29 10.59 10.6l6.3-6.3z" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
