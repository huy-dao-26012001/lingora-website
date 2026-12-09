import { memo } from "react";

interface IAvatarProps {
  initials?: string;
  label: string;
  className?: string;
}

const Avatar = ({ initials = "LG", label, className = "" }: IAvatarProps) => {
  return (
    <span
      role="img"
      aria-label={label}
      className={`inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-divider bg-accent text-sm font-semibold text-foreground ${className}`}
    >
      {initials}
    </span>
  );
};

export default memo(Avatar);
