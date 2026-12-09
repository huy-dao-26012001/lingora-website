import { memo } from "react";
import type { ButtonHTMLAttributes, ReactNode, MouseEvent } from "react";

// Constants
import { Variants, Sizes } from "@/constants";

// Icons
import { AiOutlineLoading3Quarters } from "react-icons/ai";

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  type?: "button" | "submit" | "reset";
  variants?: Variants;
  sizes?: Sizes;
  isDisabled?: boolean;
  isLoading?: boolean;
  iconOnly?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  label?: string;
  children?: ReactNode;
  customClassName?: string;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

const Button = ({
  type = "button",
  variants = Variants.Primary,
  sizes = Sizes.Medium,
  disabled = false,
  isDisabled = false,
  isLoading = false,
  leftIcon,
  rightIcon,
  iconOnly = false,
  label = "",
  children,
  customClassName = "",
  onClick,
  ...props
}: IButtonProps) => {
  const btnVariants: Record<string, string> = {
    [Variants.Primary]:
      "border border-transparent bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
    [Variants.Secondary]:
      "border border-border bg-surface text-foreground hover:bg-surface-elevated active:bg-surface",
    [Variants.Tertiary]:
      "border border-transparent bg-transparent text-foreground hover:bg-surface-elevated active:bg-surface",
    [Variants.Surface]:
      "border border-transparent bg-transparent text-foreground hover:bg-surface-elevated active:bg-surface",
  };

  const btnSizes: Record<string, string> = {
    [Sizes.Small]: "h-10 gap-2 px-4 text-label",
    [Sizes.Medium]: "h-12 gap-2 px-5 text-button",
    [Sizes.Large]: "h-14 gap-2 px-6 text-button",
  };

  const btnClassName: string = `${btnVariants[variants]} ${btnSizes[sizes]} ${customClassName}`;

  return (
    <button
      {...props}
      type={type}
      className={`inline-flex shrink-0 cursor-pointer items-center justify-center rounded-12 font-sans font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 ${btnClassName}`}
      disabled={disabled || isDisabled || isLoading}
      aria-busy={isLoading || undefined}
      onClick={onClick}
    >
      {isLoading ? (
        <AiOutlineLoading3Quarters />
      ) : (
        leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>
      )}

      {!iconOnly && (children ?? label)}

      {!isLoading && rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
    </button>
  );
};

export default memo(Button);
