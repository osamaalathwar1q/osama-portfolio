import React from "react";

interface TechBadgeProps {
  name: string;
  variant?: "cyan" | "blue" | "purple" | "default";
  size?: "sm" | "md";
}

export const TechBadge: React.FC<TechBadgeProps> = ({
  name,
  variant = "cyan",
  size = "sm",
}) => {
  const variants = {
    cyan: "bg-[#EEF2E8] text-[#3F4D2F] border-[#87966A]/35 hover:border-[#596B3F]/60",
    blue: "bg-[#F7F8F4] text-[#596B3F] border-[#87966A]/30 hover:border-[#596B3F]/50",
    purple: "bg-[#EEF2E8] text-[#3F4D2F] border-[#596B3F]/30 hover:border-[#3F4D2F]/60",
    default: "bg-[#F7F8F4] text-[#697064] border-[#E9ECE5] hover:border-[#87966A]/50 hover:text-[#20251D]",
  };

  const sizes = {
    sm: "px-2.5 py-1 text-[11px]",
    md: "px-3.5 py-1.5 text-xs font-semibold",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-lg border font-medium transition-colors duration-200 ${variants[variant]} ${sizes[size]}`}
    >
      <span className="h-1 w-1 rounded-full bg-current opacity-70" />
      {name}
    </span>
  );
};
