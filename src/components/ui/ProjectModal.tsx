"use client";

import React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ShieldAlert, CheckCircle2, Layers, Cpu } from "lucide-react";
import { Project } from "@/types";
import { TechBadge } from "./TechBadge";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#20251D]/65 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          className="relative w-full max-w-3xl bg-white border border-[#E9ECE5] rounded-3xl overflow-hidden shadow-2xl shadow-[#20251D]/20 z-10 my-8"
        >
          {/* Header Image Cover */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#F7F8F4] border-b border-[#E9ECE5]">
            <Image
              src={project.publicImagePath}
              alt={project.name}
              fill
              sizes="(max-width: 768px) 100vw, 800px"
              className="object-contain p-3"
            />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 left-4 p-2.5 rounded-full bg-white/90 border border-[#E9ECE5] text-[#20251D] hover:text-[#3F4D2F] hover:bg-white shadow-sm transition-colors z-20 cursor-pointer"
              aria-label="إغلاق"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Status Badge on Image */}
            <div className="absolute bottom-4 right-6 z-10 flex items-center gap-2">
              {project.isUnderDevelopment ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50/95 border border-amber-300 text-amber-800 backdrop-blur-md">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  قيد التطوير (Under Development)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/95 border border-[#87966A]/60 text-[#3F4D2F] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#596B3F]" />
                  جاهز ومنشور (Active Solution)
                </span>
              )}
            </div>
          </div>

          {/* Modal Content */}
          <div className="p-6 sm:p-8 space-y-6">
            <div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#20251D] tracking-tight">
                {project.name}
              </h3>
              <p className="mt-3 text-[#697064] text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Key Features */}
            {project.keyFeatures && project.keyFeatures.length > 0 && (
              <div className="space-y-3 pt-2 border-t border-[#E9ECE5]">
                <h4 className="text-sm font-bold text-[#20251D] flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[#596B3F]" />
                  أبرز المزايا والوظائف البرمجية:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.keyFeatures.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-[#697064]">
                      <CheckCircle2 className="h-4 w-4 text-[#596B3F] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Technologies Used */}
            <div className="space-y-3 pt-2 border-t border-[#E9ECE5]">
              <h4 className="text-sm font-bold text-[#20251D] flex items-center gap-2">
                <Cpu className="h-4 w-4 text-[#596B3F]" />
                التقنيات وأدوات التطوير المستخدمة:
              </h4>
              <div dir="ltr" className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <TechBadge key={idx} name={tech} variant={idx % 2 === 0 ? "cyan" : "blue"} size="md" />
                ))}
              </div>
            </div>

            {/* Modal Actions Footer */}
            <div className="pt-6 border-t border-[#E9ECE5] flex flex-wrap items-center justify-between gap-4">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3 text-base font-medium rounded-xl bg-[#596B3F] text-white shadow-md shadow-[#3F4D2F]/15 hover:bg-[#3F4D2F] transition-all duration-300"
                >
                  <span>زيارة رابط المشروع المباشر</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              ) : project.isUnderDevelopment ? (
                <div className="px-5 py-2.5 rounded-xl bg-amber-50 border border-amber-300/80 text-amber-800 text-sm font-semibold flex items-center gap-2">
                  <ShieldAlert className="h-4 w-4" />
                  <span>المشروع قيد التطوير - لا يوجد رابط خارجي حالياً</span>
                </div>
              ) : (
                <div className="px-5 py-2.5 rounded-xl bg-[#EEF2E8] border border-[#87966A]/45 text-[#3F4D2F] text-sm font-semibold">
                  <span>لا يتوفر رابط عرض خارجي عام حالياً</span>
                </div>
              )}

              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:bg-[#E9ECE5] text-sm font-medium transition-colors cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
