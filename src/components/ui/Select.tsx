import { SelectHTMLAttributes, forwardRef } from "react";
import { ChevronDown } from "lucide-react";

interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
  hint?: string;
  placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { label, options, error, hint, placeholder, className = "", id, ...props },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-urugo-ink dark:text-white"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={inputId}
            className={[
              "w-full appearance-none rounded-xl border bg-white dark:bg-urugo-dark-surface text-urugo-ink dark:text-white",
              "border-urugo-teal-200 dark:border-urugo-dark-border",
              "focus:outline-none focus:ring-2 focus:ring-urugo-amber-400 focus:border-transparent",
              "transition-colors duration-150 pl-4 pr-10 py-2.5 text-sm",
              error ? "border-red-500 focus:ring-red-400" : "",
              className,
            ]
              .filter(Boolean)
              .join(" ")}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-urugo-ink/40 dark:text-white/40 pointer-events-none"
          />
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
        {hint && !error && (
          <p className="text-xs text-urugo-ink/50 dark:text-white/40">{hint}</p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";
export default Select;
