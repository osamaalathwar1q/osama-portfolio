"use client";

import React from "react";
import {
  User,
  BrainCircuit,
  Workflow,
  Code2,
  CheckCircle2,
  Compass,
  FolderGit2,
  ArrowLeft,
  Wrench,
} from "lucide-react";
import { SectionTitle } from "../ui/SectionTitle";
import { GlassCard } from "../ui/GlassCard";

const whatIDoGroups = [
  {
    icon: <BrainCircuit className="h-5 w-5 text-[#3F4D2F]" />,
    title: "AI & Intelligent Solutions",
    arabicTitle: "الذكاء الاصطناعي والحلول الذكية",
    items: [
      "تطوير حلول تعتمد على الذكاء الاصطناعي لخدمة الأعمال والمستخدمين",
      "دمج نماذج الذكاء الاصطناعي في التطبيقات والأنظمة القائمة",
      "بناء وتوظيف وكلاء الذكاء الاصطناعي (AI Agents) التفاعليين",
    ],
  },
  {
    icon: <Workflow className="h-5 w-5 text-[#596B3F]" />,
    title: "Automation & Integration",
    arabicTitle: "الأتمتة وتكامل الأنظمة",
    items: [
      "تصميم سير العمل الآلي باستخدام n8n",
      "أتمتة العمليات المتكررة وتقليل التدخل اليدوي",
      "ربط الأنظمة والخدمات المختلفة باستخدام APIs",
    ],
  },
  {
    icon: <Code2 className="h-5 w-5 text-[#596B3F]" />,
    title: "Software & Application Development",
    arabicTitle: "تطوير البرمجيات والتطبيقات",
    items: [
      "تطوير تطبيقات الموبايل باستخدام Flutter وDart",
      "تطوير مواقع الويب باستخدام HTML5 وCSS3 وJavaScript",
      "تطوير الأنظمة والبرمجيات المكتبية باستخدام C# وقواعد البيانات",
    ],
  },
];

const technicalApproachSteps = [
  { step: "01", title: "فهم المشكلة والاحتياج", desc: "تحليل سير العمل الحالي وتحديد نقاط الأتمتة أو الفجوة التقنية." },
  { step: "02", title: "تصميم الحل المناسب", desc: "رسم بنية واضحة للنظام أو وكيل الذكاء الاصطناعي وتدفق البيانات." },
  { step: "03", title: "اختيار التقنيات المناسبة", desc: "انتقاء الأدوات والنماذج وواجهات الربط الملائمة لحجم المشروع." },
  { step: "04", title: "تطوير الحل ودمج الخدمات", desc: "بناء التطبيق أو مسار الأتمتة وربطه بقواعد البيانات والـ APIs." },
  { step: "05", title: "اختبار الوظائف والتحقق", desc: "فحص السيناريوهات الأساسية والتأكد من استقرار النظام قبل التسليم." },
];

const coreToolsSummary = [
  "AI Agents",
  "n8n",
  "LM Studio",
  "REST APIs",
  "Flutter & Dart",
  "HTML5 / CSS3 / JS",
  "C#",
  "SQL Server",
  "Postman",
  "Git & GitHub",
  "Visual Studio",
  "VS Code",
];

const projectDomains = [
  {
    title: "حلول الذكاء الاصطناعي ووكلاء AI Agents والأتمتة",
    description:
      "أنظمة تفاعلية توظف وكلاء الذكاء الاصطناعي وتقنيات RAG وأتمتة n8n لخدمة الموظفين والعملاء والطلاب:",
    projects: [
      { name: "MADID AI", detail: "إدارة موارد بشرية ووكيل WhatsApp مع RAG وn8n" },
      { name: "Al-Hikma AI", detail: "مساعد أكاديمي ذكي للطلاب باللغة العربية عبر RAG" },
      { name: "GOLDEN TECH", detail: "وكيل مبيعات ذكي عبر Telegram وGoogle Sheets وn8n" },
      { name: "Noor Alhayat AI Clinic", detail: "أتمتة حجوزات ومواعيد العيادة عبر وكيل ذكي وn8n" },
    ],
  },
  {
    title: "المنصات الرقمية وتكامل الأنظمة والخدمات",
    description:
      "مشاريع تجمع بين واجهات الاستخدام المتعددة وربط مزودي الخدمات وإدارة الوثائق المؤسسية:",
    projects: [
      { name: "AFAQ STORE", detail: "منصة خدمات رقمية وأدوات AI بـ Flutter وNestJS" },
      { name: "AFAQ CODE", detail: "الواجهة الرسمية لمبادرة وفريق الحلول الرقمية" },
      { name: "Mihwar System", detail: "نظام أرشفة إلكترونية وإدارة مستندات وصلاحيات" },
    ],
  },
  {
    title: "أنظمة الإدارة وتطبيقات الموبايل والويب",
    description:
      "حلول تطبيقية تغطي أنظمة سطح المكتب وقواعد البيانات وتطبيقات الهاتف وصفحات الويب:",
    projects: [
      { name: "Tadbeer ERP", detail: "نظام مبيعات ومخازن مكتبي بـ C# وSQL Server" },
      { name: "Smart Store", detail: "منظومة سحابية لإدارة المتاجر والعمليات اليومية" },
      { name: "Rasd App", detail: "تطبيق إخباري وملاحظات محلية بـ Flutter وSQLite" },
      { name: "World Investment", detail: "صفحة هبوط متجاوبة للخدمات الاستثمارية" },
    ],
  },
];

export const About = () => {
  return (
    <section
      id="about"
      className="relative py-24 bg-[#F7F8F4] overflow-hidden border-y border-[#E9ECE5]"
    >
      {/* Subtle Ambient Olive Glow */}
      <div className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-[#87966A]/10 blur-[130px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        <SectionTitle
          badge="نبذة عن المهندس"
          title="من الذكاء الاصطناعي إلى الأنظمة العملية"
          subtitle="نظرة أعمق على خلفيتي التقنية، ومجالات عملي، وأسلوبي في تطوير الحلول، وكيف تنعكس هذه الخبرات في مشاريعي الفعلية."
        />

        {/* 1. Professional Introduction */}
        <GlassCard glowColor="cyan" className="p-6 sm:p-8">
          <div className="flex flex-col md:flex-row md:items-start gap-5">
            <div className="p-3.5 rounded-2xl bg-[#EEF2E8] text-[#3F4D2F] border border-[#87966A]/35 shrink-0 w-fit">
              <User className="h-6 w-6" />
            </div>
            <div className="space-y-4 text-right flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E9ECE5] pb-3">
                <h3 className="text-xl sm:text-2xl font-bold text-[#20251D]">
                  أسامة أحمد محمد عثمان
                </h3>
                <span dir="ltr" className="text-xs sm:text-sm font-bold text-[#596B3F]">
                  AI &amp; Automation Engineer
                </span>
              </div>

              <div className="space-y-3 text-[#697064] text-sm sm:text-base leading-relaxed">
                <p>
                  أنا مهندس ذكاء اصطناعي وأتمتة، ومؤسس منصة{" "}
                  <strong className="text-[#20251D] font-semibold">AFAQ CODE</strong>، أعمل على تصميم وبناء حلول برمجية ذكية تعالج تحديات العمل الفعلية وتبسّط العمليات اليومية داخل المؤسسات والمشاريع.
                </p>
                <p>
                  يرتكز عملي على توظيف تقنيات الذكاء الاصطناعي ووكلائه (<span dir="ltr">AI Agents</span>) وأتمتة سير العمل كمحور أساسي، مدعوماً بقدرتي على تطوير تطبيقات الموبايل، ومواقع الويب، والأنظمة المكتبية، وربطها بواجهات برمجية وقواعد بيانات موثوقة لتقديم حل متكامل قابل للاستخدام والتطوير.
                </p>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* 2. What I Do */}
        <div className="space-y-5">
          <h3 className="text-lg sm:text-xl font-bold text-[#20251D] text-right">
            مجالات عملي الأساسية
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {whatIDoGroups.map((group) => (
              <GlassCard
                key={group.title}
                glowColor="blue"
                className="flex flex-col space-y-4 h-full"
              >
                <div className="flex items-start gap-3 border-b border-[#E9ECE5] pb-3.5">
                  <div className="p-2.5 rounded-xl bg-[#EEF2E8] border border-[#87966A]/35 shrink-0">
                    {group.icon}
                  </div>
                  <div className="min-w-0">
                    <h4
                      dir="ltr"
                      className="text-sm sm:text-base font-bold text-[#20251D] text-right leading-snug"
                    >
                      {group.title}
                    </h4>
                    <p className="text-xs text-[#697064] mt-0.5">{group.arabicTitle}</p>
                  </div>
                </div>

                <ul className="space-y-2.5 flex-1">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#697064] leading-relaxed"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#596B3F] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* 3. Technical Approach & 4. Core Tools Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <GlassCard glowColor="cyan" className="lg:col-span-7 space-y-5">
            <div className="flex items-center gap-2.5 border-b border-[#E9ECE5] pb-3">
              <Compass className="h-5 w-5 text-[#596B3F]" />
              <h3 className="text-base sm:text-lg font-bold text-[#20251D]">
                أسلوبي العملي في بناء الحلول
              </h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {technicalApproachSteps.map((item) => (
                <div
                  key={item.step}
                  className="p-3.5 rounded-xl bg-[#F7F8F4] border border-[#E9ECE5] space-y-1"
                >
                  <span className="text-[11px] font-bold text-[#596B3F]">{item.step}</span>
                  <h4 className="text-sm font-bold text-[#20251D]">{item.title}</h4>
                  <p className="text-xs text-[#697064] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard glowColor="blue" className="lg:col-span-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="flex items-center gap-2.5 border-b border-[#E9ECE5] pb-3">
                <Wrench className="h-5 w-5 text-[#596B3F]" />
                <h3 className="text-base sm:text-lg font-bold text-[#20251D]">
                  أبرز التقنيات والأدوات اليومية
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#697064] leading-relaxed">
                ملخص سريع للتقنيات التي أعتمد عليها بصورة مباشرة في مشاريعي الحالية:
              </p>
              <div dir="ltr" className="flex flex-wrap gap-2">
                {coreToolsSummary.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1.5 rounded-xl bg-[#EEF2E8] border border-[#87966A]/35 text-xs font-semibold text-[#3F4D2F]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#skills"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#3F4D2F] hover:text-[#596B3F] transition-colors pt-2 border-t border-[#E9ECE5]"
            >
              <span>عرض التصنيف الكامل للمهارات</span>
              <ArrowLeft className="h-4 w-4" />
            </a>
          </GlassCard>
        </div>

        {/* 5. Real Projects & Experience Linkage */}
        <GlassCard glowColor="cyan" className="space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E9ECE5] pb-4">
            <div className="flex items-center gap-2.5">
              <FolderGit2 className="h-5 w-5 text-[#596B3F]" />
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[#20251D]">
                  كيف تنعكس خبرتي في مشاريعي الفعلية
                </h3>
                <p className="text-xs text-[#697064] mt-0.5">
                  نماذج حقيقية من الأعمال المنفذة في معرض المشاريع
                </p>
              </div>
            </div>
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EEF2E8] border border-[#87966A]/40 text-xs font-semibold text-[#3F4D2F] hover:bg-[#596B3F] hover:text-white transition-colors"
            >
              <span>الانتقال إلى معرض المشاريع</span>
              <ArrowLeft className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {projectDomains.map((domain) => (
              <div
                key={domain.title}
                className="p-4 rounded-2xl bg-[#F7F8F4] border border-[#E9ECE5] space-y-3"
              >
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-[#20251D]">{domain.title}</h4>
                  <p className="text-xs text-[#697064] leading-relaxed">{domain.description}</p>
                </div>
                <ul className="space-y-2 pt-1">
                  {domain.projects.map((proj) => (
                    <li
                      key={proj.name}
                      className="p-2.5 rounded-xl bg-white border border-[#E9ECE5] text-xs"
                    >
                      <span dir="ltr" className="block font-bold text-[#3F4D2F] text-right">
                        {proj.name}
                      </span>
                      <span className="block text-[#697064] mt-0.5">{proj.detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </section>
  );
};
