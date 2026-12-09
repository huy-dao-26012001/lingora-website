import { memo } from "react";
import type { SelectHTMLAttributes } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";

export interface ISelectOption {
  value: string;
  label: string;
}

interface ISelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  id: string;
  label: string;
  options: ISelectOption[];
  error?: string;
}

const Select = ({ id, label, options, error, className = "", ...props }: ISelectProps) => {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label font-semibold text-foreground">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          aria-invalid={Boolean(error) || undefined}
          className={`h-12 w-full appearance-none rounded-12 border bg-surface pr-10 pl-4 text-body-sm text-foreground transition-colors duration-150 focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
            error ? "border-error" : "border-border"
          } ${className}`}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <MdKeyboardArrowDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-text-muted"
        />
      </div>
      {error && <p className="text-caption text-error">{error}</p>}
    </div>
  );
};

export default memo(Select);
