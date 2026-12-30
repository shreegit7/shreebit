"use client";

import Link from "next/link";
import React from "react";

export default function Navbar() {
  const [isLight, setIsLight] = React.useState(false);

  const toggleTheme = () => {
    const nextIsLight = !isLight;
    setIsLight(nextIsLight);
    document.documentElement.dataset.theme = nextIsLight ? "light" : "dark";
  };

  return (
    <header className="bg-[var(--page)]">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between border-b border-[var(--line)] px-6 sm:px-10"
      >
        <Link href="/" className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center text-[var(--accent)]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m9.5 14.5-1.7 1.7a4 4 0 0 1-5.7-5.7l3.4-3.4a4 4 0 0 1 5.7 0" />
              <path d="m14.5 9.5 1.7-1.7a4 4 0 0 1 5.7 5.7l-3.4 3.4a4 4 0 0 1-5.7 0" />
              <path d="m8 12 8-8" />
            </svg>
          </span>
          <span className="text-xl font-black tracking-[-0.055em] text-[var(--text)]">
            shreebit<span className="text-[var(--accent)]">.</span>
          </span>
        </Link>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle color theme"
          aria-pressed={isLight}
          className="flex items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--surface)] p-1 shadow-[0_0_24px_rgba(0,0,0,0.18)] transition"
        >
          <span
            className={isLight ? "grid h-7 w-7 place-items-center rounded-full text-[var(--muted)]" : "grid h-7 w-7 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_14px_rgba(180,255,63,0.35)]"}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42" />
            </svg>
          </span>
          <span
            className={isLight ? "grid h-7 w-7 place-items-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] shadow-[0_0_14px_rgba(180,255,63,0.35)]" : "grid h-7 w-7 place-items-center rounded-full text-[var(--muted)]"}
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
              <path d="M20.7 14.4A8.8 8.8 0 0 1 9.6 3.3 9 9 0 1 0 20.7 14.4Z" />
            </svg>
          </span>
        </button>
      </nav>
    </header>
  );
}
