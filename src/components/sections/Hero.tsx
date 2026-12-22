"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowLeft, Download, Sparkles, Workflow, Layers, BrainCircuit, ShieldCheck } from "lucide-react";
import { Button } from "../ui/Button";
import {
  GithubIcon,
  LinkedinIcon,
  InstagramIcon,
  TelegramIcon,
  WhatsappIcon,
  HuggingFaceIcon,
} from "../ui/SocialIcons";
import { contactInfo } from "@/data/socials";

const heroFocusTags = [
  { icon: <BrainCircuit className="h-4 w-4 text-[#596B3F]" />, label: "AI Integration & Agents" },
  { icon: <Workflow className="h-4 w-4 text-[#3F4D2F]" />, label: "Workflow Automation (n8n)" },
  { icon: <Layers className="h-4 w-4 text-[#596B3F]" />, label: "Founder of AFAQ CODE" },
];

export const Hero = () => {
  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-white">
      {/* Calm Olive Ambient Glows */}
      <div className="pointer-events-none absolute top-1/4 right-10 h-96 w-96 rounded-full bg-[#87966A]/10 blur-[140px]" />
      <div className="pointer-events-none absolute bottom-10 left-10 h-96 w-96 rounded-full bg-[#596B3F]/8 blur-[140px]" />
      <div className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-64 w-full max-w-4xl bg-gradient-to-b from-[#EEF2E8]/60 to-transparent blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Content Column (RTL right side) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 text-right"
          >
            {/* Status Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#EEF2E8] border border-[#87966A]/40 shadow-sm shadow-[#3F4D2F]/5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#87966A] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#596B3F]"></span>
              </span>
              <span className="text-xs sm:text-sm font-semibold text-[#3F4D2F]">
                متاح لمشاريع الذكاء الاصطناعي والأتمتة وتطوير الأنظمة
              </span>
            </div>

            {/* Name & Core Title */}
            <div className="space-y-3">
              <p className="text-[#697064] text-base sm:text-lg font-medium">
                أهلاً بك، أنا
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-black text-[#20251D] tracking-tight leading-tight">
                أسامة أحمد محمد عثمان
                <span
                  dir="ltr"
                  className="block mt-2 text-lg sm:text-xl font-semibold text-[#697064] text-right tracking-normal"
                >
                  Osama Ahmed Mohammed Othman
                </span>
              </h1>
              <div className="pt-1">
                <span className="block gradient-text text-2xl sm:text-4xl font-extrabold leading-snug">
                  مهندس الذكاء الاصطناعي والأتمتة
                </span>
                <span
                  dir="ltr"
                  className="block text-sm sm:text-base font-bold text-[#3F4D2F] text-right mt-1 tracking-wide"
                >
                  AI &amp; Automation Engineer
                </span>
              </div>
            </div>

            {/* Core Value Statement */}
            <p className="text-[#697064] text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              أبني حلولاً برمجية ذكية تجمع بين وكلاء الذكاء الاصطناعي (<span dir="ltr">AI Agents</span>)، وأتمتة سير العمل، ودمج تقنيات الذكاء الاصطناعي داخل التطبيقات والمواقع والأنظمة لتحويل العمليات اليدوية إلى تجربة رقمية عملية وأكثر كفاءة.
            </p>

            {/* Concise Focus Tags */}
            <div className="flex flex-wrap gap-2.5 pt-1">
              {heroFocusTags.map((tag) => (
                <div
                  key={tag.label}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-xs sm:text-sm font-medium text-[#20251D]"
                >
                  {tag.icon}
                  <span dir="ltr">{tag.label}</span>
                </div>
              ))}
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-3">
              <Button
                variant="primary"
                size="lg"
                href="#projects"
                icon={<ArrowLeft className="h-5 w-5" />}
              >
                استكشف مشاريعي
              </Button>
              <a
                href="/cv/Osama_Ahmed_CV_EN.pdf"
                download="Osama_Ahmed_CV_EN.pdf"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-base sm:text-lg font-semibold rounded-xl border border-[#596B3F] bg-white text-[#3F4D2F] shadow-sm hover:bg-[#EEF2E8] hover:border-[#3F4D2F] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <Download className="h-5 w-5" />
                <span>Download CV</span>
              </a>
              <Button
                variant="secondary"
                size="lg"
                href="#about"
              >
                عنّي
              </Button>
              <Button
                variant="glass"
                size="lg"
                href="#contact"
              >
                تواصل معي
              </Button>
            </div>

            {/* Official Profiles Row */}
            <div className="pt-6 border-t border-[#E9ECE5] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-xs text-[#697064] font-medium">المنصات الرسمية:</span>
                <div className="flex items-center gap-2">
                  <a
                    href={contactInfo.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                    aria-label="GitHub"
                    className="p-2 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={contactInfo.huggingFaceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Hugging Face"
                    aria-label="Hugging Face"
                    className="p-2 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors"
                  >
                    <HuggingFaceIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={contactInfo.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn"
                    aria-label="LinkedIn"
                    className="p-2 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={contactInfo.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Instagram"
                    aria-label="Instagram"
                    className="p-2 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={contactInfo.telegramPersonalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Telegram"
                    aria-label="Telegram"
                    className="p-2 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors"
                  >
                    <TelegramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={contactInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="WhatsApp"
                    aria-label="WhatsApp"
                    className="p-2 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors"
                  >
                    <WhatsappIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-[#20251D] text-xs sm:text-sm font-semibold">
                <ShieldCheck className="h-4 w-4 text-[#596B3F]" />
                <span>حلول عملية مبنية على احتياج حقيقي</span>
              </div>
            </div>

          </motion.div>

          {/* Profile Image Column (RTL left side) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 lg:w-[420px] lg:h-[420px]">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-[#3F4D2F] via-[#596B3F] to-[#87966A] p-1 shadow-2xl shadow-[#3F4D2F]/15">
                <div className="h-full w-full bg-[#F7F8F4] rounded-[22px] overflow-hidden relative">
                  <Image
                    src="/images/p.png"
                    alt="أسامة أحمد محمد عثمان - AI & Automation Engineer"
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 420px"
                    className="object-cover object-center hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3F4D2F]/15 via-transparent to-transparent" />
                </div>
              </div>

              {/* Floating Identity Badge 1 (Top Left) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-2 sm:-left-6 bg-white/95 backdrop-blur-md px-3.5 sm:px-4 py-2.5 rounded-2xl border border-[#87966A]/40 shadow-lg shadow-[#3F4D2F]/10 flex items-center gap-2.5"
              >
                <div className="p-2 rounded-xl bg-[#EEF2E8] text-[#596B3F]">
                  <BrainCircuit className="h-4 w-4" />
                </div>
                <div dir="ltr" className="text-left">
                  <div className="text-[11px] sm:text-xs font-bold text-[#20251D] whitespace-nowrap">
                    AI &amp; Automation Engineer
                  </div>
                </div>
              </motion.div>

              {/* Floating Identity Badge 2 (Bottom Right) */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute -bottom-5 -right-2 sm:-right-6 bg-white/95 backdrop-blur-md px-3.5 sm:px-4 py-2.5 rounded-2xl border border-[#87966A]/40 shadow-lg shadow-[#3F4D2F]/10 flex items-center gap-2.5"
              >
                <div className="p-2 rounded-xl bg-[#EEF2E8] text-[#3F4D2F]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div dir="ltr" className="text-left">
                  <div className="text-[11px] sm:text-xs font-bold text-[#20251D] whitespace-nowrap">
                    AI Agents &amp; Intelligent Systems
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
