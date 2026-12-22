"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glowColor?: "blue" | "cyan" | "purple" | "none";
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  hoverEffect = true,
  glowColor = "blue",
  ...props
}) => {
  const baseClasses =
    "relative rounded-2xl p-6 overflow-hidden backdrop-blur-xl border border-[#E9ECE5] bg-white text-[#20251D] shadow-sm shadow-[#3F4D2F]/5 transition-all duration-300";

  const hoverClasses = hoverEffect
    ? "hover:border-[#87966A]/60 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#3F4D2F]/10"
    : "";

  const glowClasses = {
    blue: "hover:shadow-[#596B3F]/10",
    cyan: "hover:shadow-[#87966A]/15",
    purple: "hover:shadow-[#3F4D2F]/10",
    none: "",
  };

  return (
    <motion.div
      className={twMerge(clsx(baseClasses, hoverClasses, glowClasses[glowColor], className))}
      {...props}
    >
      {/* Background Subtle Olive Ambient Glow */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#87966A]/10 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 -bottom-20 h-40 w-40 rounded-full bg-[#596B3F]/5 blur-3xl" />
      {children}
    </motion.div>
  );
};
