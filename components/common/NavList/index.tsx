import { memo } from "react";

// Components
import NavItem from "../NavItem";

// Types
import type { INavListItem } from "@/types";

export interface INavListProps {
  items: INavListItem[];
  orientation?: "horizontal" | "vertical";
  className?: string;
  itemClassName?: string;
}

const NavList = ({
  items,
  orientation = "horizontal",
  className = "",
  itemClassName = "",
}: INavListProps) => {
  const orientationClass =
    orientation === "horizontal" ? "flex-row items-center" : "flex-col items-start";

  return (
    <ul className={`flex gap-2 ${orientationClass} ${className}`}>
      {items.map((item) => (
        <NavItem
          key={item.id}
          href={item.href}
          label={item.label}
          isActive={item.isActive}
          className={itemClassName}
          linkProps={item.linkProps}
        />
      ))}
    </ul>
  );
};

export default memo(NavList);
