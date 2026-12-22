"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, Info, ShieldAlert, ArrowLeft } from "lucide-react";
import { Project } from "@/types";
import { TechBadge } from "./TechBadge";

interface ProjectCardProps {
  project: Project;
  onSelectModal: (project: Project) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, onSelectModal }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rX = ((y - centerY) / centerY) * -8;
    const rY = ((x - centerX) / centerX) * 8;

    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: "transform 0.15s ease-out",
        }}
        className="group relative h-full flex flex-col rounded-3xl bg-white border border-[#E9ECE5] hover:border-[#87966A]/60 shadow-sm shadow-[#3F4D2F]/5 hover:shadow-xl hover:shadow-[#3F4D2F]/10 overflow-hidden transition-all duration-300"
      >
        {/* Ambient Top Glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-[#87966A]/10 blur-3xl group-hover:bg-[#596B3F]/10 transition-all duration-500" />

        {/* Project Thumbnail */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7F8F4] border-b border-[#E9ECE5]">
          <Image
            src={project.publicImagePath}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-contain p-2 group-hover:scale-[1.04] transition-transform duration-500"
          />

          {/* Status Badge */}
          <div className="absolute top-3 right-3 z-10">
            {project.isUnderDevelopment ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50/95 border border-amber-300/80 text-amber-800 backdrop-blur-md shadow-sm">
                <ShieldAlert className="h-3.5 w-3.5" />
                قيد التطوير
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/95 border border-[#87966A]/50 text-[#3F4D2F] backdrop-blur-md shadow-sm">
                <span className="h-2 w-2 rounded-full bg-[#596B3F]" />
                مشروع مكتمل
              </span>
            )}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 flex-1 flex flex-col gap-4">
          <div className="space-y-2.5 flex-1">
            <h3 className="text-lg sm:text-xl font-bold text-[#20251D] group-hover:text-[#3F4D2F] transition-colors duration-200 line-clamp-2 min-h-[3.25rem]">
              {project.name}
            </h3>
            <p className="text-[#697064] text-xs sm:text-sm leading-relaxed line-clamp-3">
              {project.description}
            </p>
          </div>

          {/* Tech Badges */}
          <div dir="ltr" className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.slice(0, 4).map((tech, idx) => (
              <TechBadge key={idx} name={tech} variant={idx % 2 === 0 ? "cyan" : "default"} />
            ))}
            {project.technologies.length > 4 && (
              <span className="text-[10px] text-[#697064] self-center font-medium px-1">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          {/* Card Footer Actions */}
          <div className="mt-auto pt-4 border-t border-[#E9ECE5] flex items-center justify-between gap-3">
            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#596B3F] text-white text-xs font-semibold hover:bg-[#3F4D2F] hover:shadow-md hover:shadow-[#3F4D2F]/20 transition-all duration-300"
              >
                <span>{project.buttonText}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            ) : project.isUnderDevelopment ? (
              <button
                onClick={() => onSelectModal(project)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 border border-amber-300/80 text-amber-800 text-xs font-semibold hover:bg-amber-100 transition-all duration-300 cursor-pointer"
              >
                <span>قيد التطوير (التفاصيل)</span>
                <Info className="h-3.5 w-3.5 shrink-0" />
              </button>
            ) : (
              <button
                onClick={() => onSelectModal(project)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EEF2E8] border border-[#87966A]/45 text-[#3F4D2F] text-xs font-semibold hover:bg-[#596B3F] hover:text-white transition-all duration-300 cursor-pointer"
              >
                <span>استعراض التفاصيل</span>
                <Info className="h-3.5 w-3.5 shrink-0" />
              </button>
            )}

            <button
              onClick={() => onSelectModal(project)}
              className="p-2 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#3F4D2F] hover:border-[#87966A]/60 transition-colors text-xs font-medium flex items-center gap-1 cursor-pointer shrink-0"
              title="عرض التفاصيل الكاملة"
            >
              <span>التفاصيل</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
