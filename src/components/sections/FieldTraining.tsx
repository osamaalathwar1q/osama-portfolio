"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  Building2,
  Calendar,
  Clock,
  FileBadge2,
  CheckCircle2,
  Maximize2,
  MapPin,
  X,
  Briefcase,
} from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { GlassCard } from "../ui/GlassCard";
import { fieldTrainingData } from "@/data/training";
import { FieldTraining as FieldTrainingItem } from "@/types";

export const FieldTraining = () => {
  const [zoomedItem, setZoomedItem] = useState<FieldTrainingItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedItem(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="training"
      className="relative py-24 bg-white overflow-hidden border-t border-[#E9ECE5]"
    >
      {/* Subtle Ambient Olive Glows */}
      <div className="pointer-events-none absolute right-10 top-1/4 h-80 w-80 rounded-full bg-[#87966A]/10 blur-[130px]" />
      <div className="pointer-events-none absolute left-10 bottom-10 h-80 w-80 rounded-full bg-[#596B3F]/6 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          badge="Field Training & Practical Experience"
          title="التدريب الميداني والخبرة العملية"
          subtitle="تدريب تعاوني تطبيقي موثّق داخل بيئة عمل مؤسسية فعلية في مجال الإدارة التقنية والبنية التحتية"
        />

        <div className="space-y-8">
          {fieldTrainingData.map((item) => (
            <GlassCard
              key={item.id}
              glowColor="cyan"
              hoverEffect={false}
              className="border-[#596B3F]/35 bg-[#F7F8F4] p-5 sm:p-8 shadow-md shadow-[#3F4D2F]/8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Details Column */}
                <div className="lg:col-span-7 space-y-6 text-right">
                  {/* Organization Header */}
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E9ECE5] pb-5">
                    <div className="flex items-start gap-3.5 min-w-0">
                      <div className="p-3 rounded-2xl bg-white border border-[#87966A]/40 text-[#3F4D2F] shrink-0 shadow-sm">
                        <Building2 className="h-6 w-6" />
                      </div>
                      <div className="min-w-0">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-[#EEF2E8] border border-[#87966A]/40 text-[#3F4D2F] mb-2">
                          <Briefcase className="h-3 w-3 text-[#596B3F]" />
                          {item.trainingType} — {item.field}
                        </span>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-[#20251D] leading-snug">
                          {item.organization}
                        </h3>
                        <p dir="ltr" className="text-xs sm:text-sm font-medium text-[#596B3F] text-right mt-0.5">
                          {item.organizationEn}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Metadata Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-[#E9ECE5]">
                      <div className="p-2 rounded-xl bg-[#EEF2E8] text-[#596B3F] shrink-0">
                        <Calendar className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] text-[#697064]">فترة التدريب</div>
                        <div className="text-xs sm:text-sm font-bold text-[#20251D]">
                          من <span dir="ltr">{item.periodStart}</span> إلى{" "}
                          <span dir="ltr">{item.periodEnd}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-[#E9ECE5]">
                      <div className="p-2 rounded-xl bg-[#EEF2E8] text-[#596B3F] shrink-0">
                        <Clock className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] text-[#697064]">إجمالي الساعات التدريبية</div>
                        <div className="text-xs sm:text-sm font-bold text-[#3F4D2F]">
                          {item.totalHours}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-[#E9ECE5]">
                      <div className="p-2 rounded-xl bg-[#EEF2E8] text-[#596B3F] shrink-0">
                        <FileBadge2 className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] text-[#697064]">رقم الشهادة وتاريخ الإصدار</div>
                        <div className="text-xs sm:text-sm font-bold text-[#20251D]">
                          <span dir="ltr">{item.certificateNumber}</span> —{" "}
                          <span dir="ltr">{item.issueDate}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-[#E9ECE5]">
                      <div className="p-2 rounded-xl bg-[#EEF2E8] text-[#596B3F] shrink-0">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[11px] text-[#697064]">المقر</div>
                        <div className="text-xs sm:text-sm font-bold text-[#20251D] truncate">
                          {item.location}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-[#697064] leading-relaxed">
                    {item.description}
                  </p>

                  {/* Topics Grid */}
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold text-[#20251D]">
                      موضوعات ومجالات التدريب الميداني:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {item.topics.map((topic) => (
                        <div
                          key={topic}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-[#E9ECE5] text-xs sm:text-sm text-[#20251D]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#596B3F] shrink-0 mt-0.5" />
                          <span className="leading-snug">{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Certificate Preview Column */}
                <div className="lg:col-span-5">
                  <button
                    type="button"
                    onClick={() => setZoomedItem(item)}
                    className="group relative block w-full rounded-2xl overflow-hidden bg-white border border-[#87966A]/45 p-2.5 shadow-sm hover:border-[#596B3F] hover:shadow-lg hover:shadow-[#3F4D2F]/12 transition-all duration-300 cursor-pointer text-right"
                    aria-label={`عرض ${item.title} بحجم أكبر`}
                  >
                    <div className="relative aspect-[1.42/1] w-full overflow-hidden rounded-xl bg-[#F7F8F4]">
                      <Image
                        src={item.publicImagePath}
                        alt={item.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 480px"
                        className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-[#3F4D2F]/0 group-hover:bg-[#3F4D2F]/30 transition-colors duration-300">
                        <span className="opacity-0 group-hover:opacity-100 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-[#3F4D2F] text-xs font-bold shadow-lg transition-opacity duration-300">
                          <Maximize2 className="h-4 w-4" />
                          تكبير ومعاينة الشهادة
                        </span>
                      </div>
                    </div>
                    <div className="pt-3 px-1 flex items-center justify-between gap-2 text-xs text-[#697064]">
                      <span className="font-semibold text-[#20251D] truncate">
                        اضغط لمعاينة الشهادة الرسمية
                      </span>
                      <span dir="ltr" className="text-[#3F4D2F] font-semibold shrink-0">
                        {item.certificateNumber}
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {zoomedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomedItem(null)}
              className="fixed inset-0 bg-[#20251D]/75 backdrop-blur-xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-5xl bg-white border border-[#E9ECE5] rounded-3xl overflow-hidden shadow-2xl z-10 my-auto"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E9ECE5] bg-[#F7F8F4]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="p-2 rounded-xl bg-[#EEF2E8] text-[#596B3F] border border-[#87966A]/35 shrink-0">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-[#20251D] truncate">
                      {zoomedItem.title}
                    </h3>
                    <p className="text-xs text-[#697064] truncate">
                      {zoomedItem.organization} —{" "}
                      <span dir="ltr">{zoomedItem.certificateNumber}</span>
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedItem(null)}
                  className="p-2 rounded-full bg-white border border-[#E9ECE5] text-[#20251D] hover:text-[#3F4D2F] hover:bg-[#EEF2E8] transition-colors cursor-pointer shrink-0"
                  aria-label="إغلاق"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-4 sm:p-6 bg-[#F7F8F4]">
                <div className="relative w-full h-[55vh] sm:h-[70vh] rounded-2xl overflow-hidden bg-white border border-[#E9ECE5]">
                  <Image
                    src={zoomedItem.publicImagePath}
                    alt={zoomedItem.title}
                    fill
                    sizes="(max-width: 1200px) 100vw, 1000px"
                    className="object-contain p-2"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
