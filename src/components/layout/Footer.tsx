"use client";

import React from "react";
import { Code2, Sparkles } from "lucide-react";
import { contactInfo } from "@/data/socials";
import { GithubIcon, LinkedinIcon, InstagramIcon, TelegramIcon, WhatsappIcon, GlobeIcon, HuggingFaceIcon } from "../ui/SocialIcons";

export const Footer = () => {
  return (
    <footer className="relative bg-[#F7F8F4] border-t border-[#E9ECE5] pt-16 pb-12 overflow-hidden">
      {/* Subtle Ambient Glow Backdrops */}
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#87966A]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-[#596B3F]/5 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1: Identity & Bio */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-[#3F4D2F] to-[#87966A] p-0.5 flex items-center justify-center">
                <div className="h-full w-full bg-white rounded-[10px] flex items-center justify-center">
                  <Code2 className="h-5 w-5 text-[#596B3F]" />
                </div>
              </div>
              <div>
                <span className="text-xl font-extrabold text-[#20251D] tracking-tight">
                  أسامة أحمد محمد
                </span>
                <span className="block text-xs text-[#596B3F] font-semibold">Founder of AFAQ CODE</span>
              </div>
            </div>
            <p className="text-[#697064] text-sm leading-relaxed max-w-md">
              مهندس برمجيات ومطور حلول تقنية متكاملة (Web, Mobile, Desktop Systems). مؤسس وقائد فريق AFAQ CODE لتقديم الحلول والتحول الرقمي المبتكر.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#3F4D2F] bg-[#EEF2E8] border border-[#87966A]/30 px-3 py-1.5 rounded-full w-fit">
              <Sparkles className="h-3.5 w-3.5 text-[#596B3F]" />
              <span>مستعد لبناء حلول برمجية استثنائية</span>
            </div>
          </div>

          {/* Col 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#20251D] tracking-wider uppercase">روابط سريعة</h4>
            <ul className="space-y-2 text-sm text-[#697064]">
              <li><a href="#hero" className="hover:text-[#596B3F] transition-colors">الرئيسية</a></li>
              <li><a href="#about" className="hover:text-[#596B3F] transition-colors">عن المهندس</a></li>
              <li><a href="#skills" className="hover:text-[#596B3F] transition-colors">المهارات والتقنيات</a></li>
              <li><a href="#projects" className="hover:text-[#596B3F] transition-colors">المشاريع البرمجية</a></li>
              <li><a href="#training" className="hover:text-[#596B3F] transition-colors">التدريب الميداني</a></li>
              <li><a href="#certificates" className="hover:text-[#596B3F] transition-colors">الشهادات والاعتمادات</a></li>
              <li><a href="#contact" className="hover:text-[#596B3F] transition-colors">التواصل المباشر</a></li>
            </ul>
          </div>

          {/* Col 3: Active Social Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#20251D] tracking-wider uppercase">شبكات التواصل</h4>
            <p className="text-xs text-[#697064]">القنوات والمنصات الرسمية المباشرة</p>
            <div className="flex flex-wrap gap-2 pt-2">
              <a href={contactInfo.githubUrl} target="_blank" rel="noopener noreferrer" title="GitHub" className="p-2.5 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors">
                <GithubIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.huggingFaceUrl} target="_blank" rel="noopener noreferrer" title="Hugging Face" aria-label="Hugging Face" className="p-2.5 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors">
                <HuggingFaceIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.linkedinUrl} target="_blank" rel="noopener noreferrer" title="LinkedIn" className="p-2.5 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors">
                <LinkedinIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.whatsappUrl} target="_blank" rel="noopener noreferrer" title="WhatsApp" className="p-2.5 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors">
                <WhatsappIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.telegramPersonalUrl} target="_blank" rel="noopener noreferrer" title="Telegram Personal" className="p-2.5 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors">
                <TelegramIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.instagramUrl} target="_blank" rel="noopener noreferrer" title="Instagram الشخصي" className="p-2.5 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors">
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.companyInstagramUrl} target="_blank" rel="noopener noreferrer" title="Instagram AFAQ CODE" className="p-2.5 rounded-xl bg-[#EEF2E8] border border-[#87966A]/40 text-[#3F4D2F] hover:bg-[#596B3F] hover:text-white transition-colors">
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a href={contactInfo.companyWebsiteUrl} target="_blank" rel="noopener noreferrer" title="AFAQ CODE Website" className="p-2.5 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] text-[#20251D] hover:text-[#596B3F] hover:border-[#87966A] transition-colors">
                <GlobeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#E9ECE5] flex items-center justify-center text-center text-xs text-[#697064]">
          <p>© 2026 Osama Ahmed Mohammed — Founder of AFAQ CODE. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
};
