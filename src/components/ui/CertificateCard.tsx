"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Calendar, Maximize2 } from "lucide-react";
import { Certificate } from "@/types";

interface CertificateCardProps {
  certificate: Certificate;
  onOpenLightbox: () => void;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  onOpenLightbox,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      onClick={onOpenLightbox}
      className="group relative h-full flex flex-col rounded-3xl bg-white border border-[#E9ECE5] hover:border-[#87966A]/60 shadow-sm shadow-[#3F4D2F]/5 hover:shadow-xl hover:shadow-[#3F4D2F]/10 overflow-hidden cursor-pointer transition-all duration-300"
    >
      {/* Image Preview Thumbnail */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F8F4] border-b border-[#E9ECE5]">
        <Image
          src={certificate.publicImagePath}
          alt={certificate.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-500"
        />

        {/* Hover Lightbox Icon Indicator */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-[#3F4D2F]/35 backdrop-blur-xs transition-opacity duration-300">
          <div className="p-3 rounded-full bg-white text-[#3F4D2F] shadow-lg font-bold flex items-center gap-2 text-xs">
            <Maximize2 className="h-4 w-4" />
            <span>عرض الشهادة</span>
          </div>
        </div>

        {/* Category Badge */}
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-white/95 border border-[#87966A]/45 text-[#3F4D2F] backdrop-blur-md shadow-sm">
            {certificate.category}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex-1 flex flex-col gap-4">
        <div className="space-y-2 flex-1">
          <h3 className="text-base sm:text-lg font-bold text-[#20251D] group-hover:text-[#3F4D2F] transition-colors line-clamp-2 min-h-[3rem]">
            {certificate.title}
          </h3>
          <p className="text-xs font-medium text-[#697064] flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 text-[#596B3F] shrink-0" />
            <span className="line-clamp-1">{certificate.issuingOrganization}</span>
          </p>
          <p className="text-xs text-[#697064] line-clamp-2 leading-relaxed pt-1">
            {certificate.description}
          </p>
        </div>

        <div className="mt-auto pt-3 border-t border-[#E9ECE5] flex items-center justify-between gap-2 text-[11px] text-[#697064]">
          <div className="flex items-center gap-1 shrink-0">
            <Calendar className="h-3.5 w-3.5 text-[#87966A]" />
            <span>{certificate.date}</span>
          </div>
          {certificate.hoursOrGrade && (
            <span className="text-[#3F4D2F] font-semibold truncate">{certificate.hoursOrGrade.split("|")[0]}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};
