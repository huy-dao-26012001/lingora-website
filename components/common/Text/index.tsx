import { memo, type HTMLAttributes } from "react";

// Constants
import { TextElement, TextVariants } from "@/constants";

interface ITextProps extends HTMLAttributes<HTMLElement> {
  as?: TextElement;
  variant?: TextVariants;
}

const textVariants: Record<TextVariants, string> = {
  "body-lg": "text-body-lg",
  "body-md": "text-body-md",
  "body-sm": "text-body-sm",
  label: "text-label",
  caption: "text-caption",
};

const Text = ({
  as: Component = TextElement.Paragraph,
  variant = TextVariants.BodyMedium,
  className = "",
  children,
  ...props
}: ITextProps) => {
  return (
    <Component
      className={`font-sans text-foreground ${textVariants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default memo(Text);
