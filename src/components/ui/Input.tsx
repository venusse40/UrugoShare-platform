import { InputHTMLAttributes, forwardRef, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      hint,
      icon,
      iconPosition = "left",
      className = "",
      id,
      ...props
    },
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
          {icon && iconPosition === "left" && (
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-urugo-ink/40 dark:text-white/40 pointer-events-none">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={[
              "w-full rounded-xl border bg-white dark:bg-urugo-dark-surface text-urugo-ink dark:text-white placeholder:text-urugo-ink/40 dark:placeholder:text-white/30",
              "border-urugo-teal-200 dark:border-urugo-dark-border",
              "focus:outline-none focus:ring-2 focus:ring-urugo-amber-400 focus:border-transparent",
              "transition-colors duration-150 py-2.5 text-sm",
              icon && iconPosition === "left" ? "pl-10 pr-4" : "",
              icon && iconPosition === "right" ? "pl-4 pr-10" : "",
              !icon ? "px-4" : "",
              error ? "border-red-500 focus:ring-red-400" : "",
              className,
            ]
              .filter(Boolean)
              .join(" ")}
            {...props}
          />
          {icon && iconPosition === "right" && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-urugo-ink/40 dark:text-white/40 pointer-events-none">
              {icon}
            </span>
          )}
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
        {hint && !error && (
          <p className="text-xs text-urugo-ink/50 dark:text-white/40">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
