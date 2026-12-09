"use client";

import { memo, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MdCheck, MdKeyboardArrowDown } from "react-icons/md";
import { Button } from "@/components/common";
import { Sizes, Variants } from "@/constants";
import type { Locale } from "@/i18n/config";
import type { SiteMessages } from "@/i18n/messages";

interface ILanguageSelectorProps {
  locale: Locale;
  messages: SiteMessages["languageSelector"];
}

const LANGUAGES: { value: Locale; label: string }[] = [
  { value: "en", label: "English" },
  { value: "vi", label: "Tiếng Việt" },
];

const LanguageSelector = ({ locale, messages }: ILanguageSelectorProps) => {
  const router = useRouter();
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
    setIsOpen(false);

    if (nextLocale === locale) return;

    const localizedPath = window.location.pathname.replace(
      /^\/(?:en|vi)(?=\/|$)/,
      `/${nextLocale}`
    );
    router.push(`${localizedPath}${window.location.search}${window.location.hash}`);
  };

  return (
    <div ref={containerRef} className="relative inline-flex flex-col">
      <Button
        type="button"
        aria-label={messages.selectLanguage}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        variants={Variants.Tertiary}
        sizes={Sizes.Small}
        customClassName="!h-8 !gap-0.5 !self-start !rounded-md !px-2 !text-xs !font-semibold"
        rightIcon={
          <MdKeyboardArrowDown
            aria-hidden="true"
            className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          />
        }
        onClick={() => setIsOpen((previous) => !previous)}
      >
        {locale.toUpperCase()}
      </Button>

      {isOpen && (
        <div
          className="absolute top-full left-0 z-50 mt-1.5 w-40 rounded-xl border border-divider bg-surface p-3 shadow-lg lg:w-56"
          role="group"
          aria-label={messages.groupLabel}
        >
          <p className="mb-2 px-0.5 text-xs text-text-muted">{messages.optionsHeading}</p>

          <div role="listbox" aria-label={messages.availableLanguages}>
            {LANGUAGES.map((language) => {
              const isSelected = locale === language.value;

              return (
                <Button
                  key={language.value}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  variants={Variants.Tertiary}
                  sizes={Sizes.Small}
                  leftIcon={
                    <MdCheck
                      aria-hidden="true"
                      className={`size-4 shrink-0 ${isSelected ? "visible" : "invisible"}`}
                    />
                  }
                  customClassName={`!h-auto !min-h-10 !w-full !justify-start !rounded-sm !px-2.5 !py-2 !text-left !text-sm !whitespace-normal ${
                    isSelected ? "!bg-accent" : "hover:!bg-surface-elevated"
                  }`}
                  onClick={() => handleSelect(language.value)}
                >
                  <span>{language.label}</span>
                </Button>
              );
            })}
          </div>

          <p className="mt-2 px-0.5 text-xs leading-relaxed text-text-muted">{messages.preview}</p>
        </div>
      )}
    </div>
  );
};

export default memo(LanguageSelector);
