"use client";

import { useSyncExternalStore } from "react";
import { Logo } from "./Logo";
import { Mark } from "./Mark";

const html = () => document.documentElement;
const watchTheme = (changed: () => void) => {
  const watch = new MutationObserver(changed);
  watch.observe(html(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => watch.disconnect();
};

export function Header() {
  const dark = useSyncExternalStore(watchTheme, () => html().dataset.theme === "dark", () => false);

  const toggle = () => {
    const next = dark ? "light" : "dark";
    html().dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked. The theme still changes for this visit.
    }
  };

  return (
    <header className="mx-auto mb-10 flex w-[min(1160px,100%-32px)] items-center gap-4 pt-5 max-sm:gap-2">
      <a className="logo" href={process.env.NEXT_PUBLIC_HOME} aria-label="Believe in Akshat, back to the portfolio" title="Back to the portfolio">
        <Logo />
      </a>
      <span className="flex items-center gap-2.5 text-xl font-bold max-sm:gap-1.5 max-sm:text-lg"><Mark />HealthWise</span>
      <a className="press round ml-auto" href={process.env.NEXT_PUBLIC_MADE} aria-label="How it was made" title="How it was made">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 16.5c0-2.2-3-3.3-3-7a6 6 0 0 1 12 0c0 3.7-3 4.800-3 7zM9.5 19.500h5M10.500 22h3" />
        </svg>
      </a>
      <button type="button" className="press round" onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} title={dark ? "Light mode" : "Dark mode"}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {dark
            ? <><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" /></>
            : <path d="M20.5 14.2A8.6 8.6 0 0 1 9.8 3.5a8.6 8.6 0 1 0 10.7 10.7Z" />}
        </svg>
      </button>
    </header>
  );
}
