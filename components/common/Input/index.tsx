import { memo } from "react";
import type { InputHTMLAttributes } from "react";

interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  error?: string;
  helperText?: string;
}

const Input = ({ id, label, error, helperText, className = "", ...props }: IInputProps) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label font-semibold text-foreground">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error) || undefined}
        className={`h-12 w-full rounded-12 border bg-surface px-4 text-body-sm text-foreground transition-colors duration-150 placeholder:text-text-muted focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? "border-error" : "border-border"
        } ${className}`}
        {...props}
      />
      {error && <p className="text-caption text-error">{error}</p>}
      {!error && helperText && <p className="text-caption text-text-muted">{helperText}</p>}
    </div>
  );
};

export default memo(Input);
