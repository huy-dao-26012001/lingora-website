import type { LinkProps } from "next/link";

export interface INavListItem {
  id: string;
  href: LinkProps["href"];
  label: string;
  isActive?: boolean;
  linkProps?: Omit<LinkProps, "href">;
}
