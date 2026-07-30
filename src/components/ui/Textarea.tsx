import { TextareaHTMLAttributes, forwardRef } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className = "", id, ...props }, ref) => {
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
        <textarea
          ref={ref}
          id={inputId}
          className={[
            "w-full rounded-xl border bg-white dark:bg-urugo-dark-surface text-urugo-ink dark:text-white placeholder:text-urugo-ink/40 dark:placeholder:text-white/30",
            "border-urugo-teal-200 dark:border-urugo-dark-border",
            "focus:outline-none focus:ring-2 focus:ring-urugo-amber-400 focus:border-transparent",
            "transition-colors duration-150 px-4 py-3 text-sm resize-vertical min-h-[100px]",
            error ? "border-red-500 focus:ring-red-400" : "",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
        {hint && !error && (
          <p className="text-xs text-urugo-ink/50 dark:text-white/40">{hint}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";
export default Textarea;
