import { memo, type HTMLAttributes } from "react";

// Constants
import { HeadingElement, HeadingSizes } from "@/constants";

interface IHeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingElement;
  size?: HeadingSizes;
}

const headingSizes: Record<HeadingSizes, string> = {
  "display-lg": "text-display-lg",
  "display-md": "text-display-md",
  "heading-1": "text-heading-1",
  "heading-2": "text-heading-2",
  "heading-3": "text-heading-3",
  "heading-4": "text-heading-4",
};

const Heading = ({
  as: Component = HeadingElement.Heading2,
  size = HeadingSizes.Heading2,
  className = "",
  children,
  ...props
}: IHeadingProps) => {
  return (
    <Component
      className={`font-heading text-foreground ${headingSizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default memo(Heading);
