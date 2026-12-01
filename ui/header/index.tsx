import { memo } from "react";

// Components
import { Logo, Navbar, ThemeToggle } from "@/components";

// Constants
import { NAVIGATION_ITEMS } from "@/constants";

const Header = () => {
  return (
    <header>
      <Logo />
      <Navbar items={NAVIGATION_ITEMS} orientation="horizontal" />
      <ThemeToggle />
    </header>
  );
};

export default memo(Header);
