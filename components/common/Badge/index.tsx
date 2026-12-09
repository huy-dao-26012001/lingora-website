import { memo } from "react";
import type { HTMLAttributes, ReactNode } from "react";

interface IBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: "accent" | "neutral" | "secondary";
  className?: string;
}

const variantClasses: Record<NonNullable<IBadgeProps["variant"]>, string> = {
  accent: "bg-accent text-foreground",
  neutral: "bg-surface-elevated text-text-secondary border border-divider",
  secondary: "bg-secondary/15 text-foreground",
};

const Badge = ({ children, variant = "accent", className = "", ...props }: IBadgeProps) => {
  return (
    <span
      className={`inline-flex w-fit items-center rounded-full px-3 py-1.5 text-label font-semibold ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

export default memo(Badge);
