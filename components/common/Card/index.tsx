import { memo } from "react";
import type { ElementType, HTMLAttributes, ReactNode } from "react";

interface ICardProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  elevated?: boolean;
  highlighted?: boolean;
  children: ReactNode;
  className?: string;
}

const Card = ({
  as: Component = "div",
  elevated = false,
  highlighted = false,
  children,
  className = "",
  ...props
}: ICardProps) => {
  const surfaceClass = elevated ? "bg-surface-elevated" : "bg-surface";
  const borderClass = highlighted ? "border-2 border-primary" : "border border-divider";

  return (
    <Component className={`rounded-24 ${surfaceClass} ${borderClass} ${className}`} {...props}>
      {children}
    </Component>
  );
};

export default memo(Card);
