"use client";

import { memo } from "react";

// Components
import { Button, LanguageSelector, Logo, Navbar, Sidebar, ThemeToggle } from "@/components";

// Constants
import { NAVIGATION_ITEMS, Variants } from "@/constants";

const Header = () => {
  const handleReloadPage = () => {
    window.location.reload();
  };
  const handleLogin = () => {
    // TODO: Update later
  };

  const handleBookTrial = () => {
    // TODO: Update later
  };

  return (
    <header className="w-full border-b border-divider bg-background">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="shrink-0 cursor-pointer" onClick={handleReloadPage}>
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden flex-1 justify-center lg:flex">
          <Navbar
            ariaLabel="Main navigation"
            items={NAVIGATION_ITEMS}
            orientation="horizontal"
            className="items-center gap-1"
            itemClassName="px-2 py-2 text-xs"
          />
        </div>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <LanguageSelector />
          <ThemeToggle />
          <Button variants={Variants.Surface} label="Login" onClick={handleLogin} />
          <Button label="Book a Free Trial" onClick={handleBookTrial} />
        </div>

        {/* Tablet / Mobile Actions */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          <LanguageSelector />
          <ThemeToggle />
          <Sidebar />
        </div>
      </div>
    </header>
  );
};

export default memo(Header);
