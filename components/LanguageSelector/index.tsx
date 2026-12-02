"use client";

import { memo, useEffect, useRef, useState } from "react";
import { MdCheck, MdKeyboardArrowDown } from "react-icons/md";

export type Locale = "en" | "vi";

interface ILanguageSelectorProps {
  locale?: Locale;
  onLocaleChange?: (locale: Locale) => void;
}

const LANGUAGES: { value: Locale; label: string }[] = [
  { value: "en", label: "English" },
  { value: "vi", label: "Tiếng Việt" },
];

const LanguageSelector = ({ locale = "en", onLocaleChange }: ILanguageSelectorProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelect = (nextLocale: Locale) => {
    onLocaleChange?.(nextLocale);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative inline-flex flex-col">
      <button
        type="button"
        aria-label="Select language"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((previous) => !previous)}
        className="inline-flex h-8 items-center gap-0.5 self-start rounded-md px-2 text-xs font-semibold text-foreground transition-colors hover:bg-surface-elevated focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none"
      >
        {locale.toUpperCase()}
        <MdKeyboardArrowDown
          aria-hidden="true"
          className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <div
          className="absolute top-full left-0 z-50 mt-1.5 w-56 rounded-xl border border-divider bg-surface p-3 shadow-lg"
          role="group"
          aria-label="Language options"
        >
          <p className="mb-2 px-0.5 text-xs text-text-muted">Language options</p>

          <div role="listbox" aria-label="Available languages">
            {LANGUAGES.map((language) => {
              const isSelected = locale === language.value;

              return (
                <button
                  key={language.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => handleSelect(language.value)}
                  className={`flex min-h-10 w-full items-center gap-2 rounded-sm px-2.5 py-2 text-left text-sm transition-colors focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none ${
                    isSelected
                      ? "bg-accent text-foreground"
                      : "text-foreground hover:bg-surface-elevated"
                  }`}
                >
                  <MdCheck
                    aria-hidden="true"
                    className={`size-4 shrink-0 ${isSelected ? "visible" : "invisible"}`}
                  />
                  <span>{language.label}</span>
                </button>
              );
            })}
          </div>

          <p className="mt-2 px-0.5 text-xs leading-relaxed text-text-muted">
            Language preview. Copy remains in English.
          </p>
        </div>
      )}
    </div>
  );
};

export default memo(LanguageSelector);
