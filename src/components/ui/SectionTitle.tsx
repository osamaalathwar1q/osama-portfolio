"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "right" | "left";
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  badge,
  title,
  subtitle,
  align = "center",
}) => {
  const alignment = {
    center: "text-center items-center",
    right: "text-right items-start",
    left: "text-left items-end",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`flex flex-col mb-12 sm:mb-16 ${alignment[align]}`}
    >
      {badge && (
        <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-[#EEF2E8] border border-[#87966A]/35 text-[#3F4D2F] mb-3">
          <span className="h-1.5 w-1.5 rounded-full bg-[#596B3F]" />
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#20251D] tracking-tight">
        {title.split(" ").map((word, idx) => (
          <span key={idx} className={idx === 1 ? "gradient-text px-1.5 inline-block" : ""}>
            {word}{" "}
          </span>
        ))}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base sm:text-lg text-[#697064] font-normal leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
