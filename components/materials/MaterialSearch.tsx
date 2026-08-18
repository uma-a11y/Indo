"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function MaterialSearch({ defaultValue = "" }: { defaultValue?: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(defaultValue);

  const submit = (next: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (next.trim()) {
      params.set("q", next.trim());
    } else {
      params.delete("q");
    }
    router.push(`/materials?${params.toString()}`);
  };

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        submit(value);
      }}
      className="flex w-full max-w-xs items-center gap-2 rounded-full border border-charcoal-800/15 bg-white px-4 py-2 focus-within:border-brass-500"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="h-4 w-4 flex-shrink-0 text-charcoal-500"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      >
        <circle cx="9" cy="9" r="6" />
        <path d="m17 17-4-4" strokeLinecap="round" />
      </svg>
      <label htmlFor="material-search" className="sr-only">
        Search materials
      </label>
      <input
        id="material-search"
        type="text"
        inputMode="search"
        autoComplete="off"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search materials..."
        className="w-full bg-transparent text-sm text-charcoal-900 placeholder:text-charcoal-500 focus:outline-none"
      />
      {value ? (
        <button
          type="button"
          onClick={() => {
            setValue("");
            submit("");
          }}
          aria-label="Clear search"
          className="flex-shrink-0 text-charcoal-500 hover:text-brass-600"
        >
          ✕
        </button>
      ) : null}
    </form>
  );
}
