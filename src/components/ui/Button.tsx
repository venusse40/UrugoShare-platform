"use client";

import Link from "next/link";
import { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type Size = "sm" | "md" | "lg" | "xl";

interface ButtonProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  fullWidth?: boolean;
  external?: boolean;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-urugo-teal-700 hover:bg-urugo-teal-600 active:bg-urugo-teal-900 text-white shadow-sm",
  secondary:
    "bg-urugo-amber-500 hover:bg-urugo-amber-600 active:bg-urugo-amber-700 text-white shadow-sm",
  outline:
    "border border-urugo-teal-300 dark:border-urugo-dark-border text-urugo-ink dark:text-white hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-surface",
  ghost:
    "text-urugo-ink/80 dark:text-white/70 hover:bg-urugo-teal-50 dark:hover:bg-urugo-dark-border",
  danger:
    "bg-red-600 hover:bg-red-700 active:bg-red-800 text-white shadow-sm",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-6 py-3 text-base gap-2",
  xl: "px-8 py-4 text-lg gap-2.5",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  type = "button",
  disabled = false,
  className = "",
  onClick,
  fullWidth = false,
  external = false,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-urugo-amber-500 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

  const classes = [
    base,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
