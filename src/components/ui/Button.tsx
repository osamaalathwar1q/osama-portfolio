"use client";

import React from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "glass";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  icon?: React.ReactNode;
  href?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  icon,
  className,
  href,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2.5 font-medium rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#596B3F] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

  const variants = {
    primary:
      "bg-[#596B3F] text-white shadow-md shadow-[#3F4D2F]/15 hover:bg-[#3F4D2F] hover:shadow-lg hover:shadow-[#3F4D2F]/20 hover:scale-[1.02] active:scale-[0.98]",
    secondary:
      "bg-[#F7F8F4] text-[#20251D] hover:bg-[#E9ECE5] border border-[#E9ECE5] hover:border-[#87966A]/60 hover:scale-[1.02] active:scale-[0.98]",
    outline:
      "border border-[#596B3F]/40 text-[#3F4D2F] hover:bg-[#596B3F]/10 hover:border-[#596B3F] hover:scale-[1.02] active:scale-[0.98]",
    glass:
      "bg-white text-[#20251D] hover:text-[#3F4D2F] hover:bg-[#F7F8F4] border border-[#E9ECE5] hover:border-[#87966A]/60 shadow-sm hover:scale-[1.02] active:scale-[0.98]",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg font-semibold",
  };

  const combinedClasses = twMerge(
    clsx(baseStyles, variants[variant], sizes[size], className)
  );

  if (href) {
    return (
      <a href={href} className={combinedClasses}>
        {children}
        {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
      </a>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {children}
      {icon && <span>{icon}</span>}
    </button>
  );
};
