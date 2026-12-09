import { memo } from "react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type ILinkButtonProps = Omit<ComponentProps<typeof Link>, "children" | "className"> & {
  children: ReactNode;
  className?: string;
};

const LinkButton = ({ children, className = "", ...props }: ILinkButtonProps) => {
  return (
    <Link
      {...props}
      className={`inline-flex h-12 shrink-0 items-center justify-center rounded-12 border border-border bg-surface px-5 font-sans text-button font-semibold whitespace-nowrap text-foreground transition-colors duration-150 hover:bg-surface-elevated focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:bg-surface ${className}`}
    >
      {children}
    </Link>
  );
};

export default memo(LinkButton);
