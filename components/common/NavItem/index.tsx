import { memo, type ReactNode, type HTMLAttributes } from "react";
import Link from "next/link";
import type { LinkProps } from "next/link";

interface INavItemProps extends HTMLAttributes<HTMLLIElement> {
  href: LinkProps["href"];
  label: string;
  isActive?: boolean;
  icon?: ReactNode;
  className?: string;
  linkProps?: Omit<LinkProps, "href">;
}

const NavItem = ({
  href,
  label,
  isActive = false,
  icon = "",
  className = "",
  linkProps,
  ...props
}: INavItemProps) => {
  const activeClassName = isActive
    ? "bg-primary/10 text-primary"
    : "text-foreground hover:bg-surface-elevated hover:text-primary";
  const linkClassName = `inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2`;

  return (
    <li className="list-none" {...props}>
      <Link
        {...linkProps}
        href={href}
        aria-current={isActive ? "page" : undefined}
        className={`${linkClassName} ${activeClassName} ${className}`}
      >
        {icon && <span className="inline-flex shrink-0 items-center justify-center">{icon}</span>}

        <span>{label}</span>
      </Link>
    </li>
  );
};

export default memo(NavItem);
