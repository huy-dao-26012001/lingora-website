import { memo } from "react";

// Components
import { LanguageSelector, Logo, Navbar, ThemeToggle } from "@/components";

// Constants
import { NAVIGATION_ITEMS } from "@/constants";

const Header = () => {
  return (
    <header>
      <Logo />
      <Navbar items={NAVIGATION_ITEMS} orientation="horizontal" />
      <ThemeToggle />
      <LanguageSelector />
    </header>
  );
};

export default memo(Header);
