import { memo } from "react";

// Components
import NavList from "../common/NavList";

// Types
import type { INavListItem } from "@/types";

interface INavBarProps {
  items: INavListItem[];
  ariaLabel?: string;
  orientation?: "horizontal" | "vertical";
  className?: string;
  itemClassName?: string;
}

const Navbar = ({ items, ariaLabel, className, itemClassName, orientation }: INavBarProps) => (
  <nav aria-label={ariaLabel}>
    <NavList
      items={items}
      orientation={orientation}
      className={className}
      itemClassName={itemClassName}
    />
  </nav>
);

export default memo(Navbar);
