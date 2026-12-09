"use client";

import { memo } from "react";
import Link from "next/link";

// Components
import { Button, LanguageSelector, Logo, Navbar, Sidebar, ThemeToggle } from "@/components";
import type { Locale } from "@/i18n/config";
import type { SiteMessages } from "@/i18n/messages";

// Constants
import { Variants } from "@/constants";

// Overlays
import { useOverlay } from "@/ui/overlays/OverlayContext";

interface IHeaderProps {
  locale: Locale;
  messages: SiteMessages;
}

const Header = ({ locale, messages }: IHeaderProps) => {
  const { openOverlay } = useOverlay();

  const handleLogin = () => {
    openOverlay({ type: "login" });
  };

  const handleBookTrial = () => {
    openOverlay({ type: "booking" });
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-divider bg-background/95 backdrop-blur-xs">
      <div className="mx-auto flex h-20 w-full max-w-360 items-center justify-between gap-4 px-6 md:px-8 xl:h-22 xl:px-20">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          aria-label={messages.navigation.homeLinkLabel}
          className="shrink-0 rounded-8 focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none"
        >
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden flex-1 justify-center lg:flex">
          <Navbar
            ariaLabel={messages.navigation.mainLabel}
            items={messages.navigation.items}
            orientation="horizontal"
            className="items-center gap-1"
            itemClassName="px-2.5 py-2 text-xs"
          />
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <LanguageSelector locale={locale} messages={messages.languageSelector} />
          <ThemeToggle messages={messages.theme} />
          <Button
            variants={Variants.Surface}
            label={messages.actions.login}
            onClick={handleLogin}
          />
          <Button label={messages.actions.bookTrial} onClick={handleBookTrial} />
        </div>

        {/* Tablet / Mobile Actions */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LanguageSelector locale={locale} messages={messages.languageSelector} />
          <ThemeToggle messages={messages.theme} />
          <Sidebar messages={messages} />
        </div>
      </div>
    </header>
  );
};

export default memo(Header);
