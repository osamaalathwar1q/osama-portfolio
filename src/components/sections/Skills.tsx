"use client";

import React, { useState } from "react";
import { SectionTitle } from "../ui/SectionTitle";
import { GlassCard } from "../ui/GlassCard";
import {
  BrainCircuit,
  Workflow,
  Smartphone,
  Code2,
  Database,
  Wrench,
  CheckCircle,
} from "lucide-react";

interface SkillCategory {
  id: string;
  name: string;
  shortLabel: string;
  subtitle: string;
  icon: React.ReactNode;
  featured?: boolean;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    id: "ai-agents",
    name: "AI & Artificial Intelligence",
    shortLabel: "AI",
    subtitle: "الذكاء الاصطناعي ووكلاء الذكاء الاصطناعي",
    icon: <BrainCircuit className="h-5 w-5 text-[#3F4D2F]" />,
    featured: true,
    skills: [
      "Artificial Intelligence (AI)",
      "AI Agents Development",
      "AI Integration",
      "AI-Powered Software Development",
      "Prompt Engineering",
      "Local AI Models",
      "LM Studio",
    ],
  },
  {
    id: "automation",
    name: "Automation & Integration",
    shortLabel: "Automation",
    subtitle: "الأتمتة وتكامل الأنظمة",
    icon: <Workflow className="h-5 w-5 text-[#596B3F]" />,
    featured: true,
    skills: [
      "Workflow Automation",
      "n8n",
      "Business Process Automation",
      "API Integration",
      "REST APIs",
      "System Integration",
    ],
  },
  {
    id: "app-web",
    name: "Application & Web Development",
    shortLabel: "App & Web",
    subtitle: "تطوير التطبيقات والويب",
    icon: <Smartphone className="h-5 w-5 text-[#596B3F]" />,
    skills: [
      "Flutter",
      "Dart",
      "HTML5",
      "CSS3",
      "JavaScript",
      "Responsive Web Design",
      "Web Development",
      "Mobile Application Development",
    ],
  },
  {
    id: "software",
    name: "Software Development",
    shortLabel: "Software",
    subtitle: "تطوير البرمجيات والبرمجة",
    icon: <Code2 className="h-5 w-5 text-[#596B3F]" />,
    skills: [
      "C#",
      "Object-Oriented Programming (OOP)",
      "Software Development",
      "Desktop Application Development",
    ],
  },
  {
    id: "database",
    name: "Database & Data Management",
    shortLabel: "Database",
    subtitle: "قواعد البيانات وإدارة البيانات",
    icon: <Database className="h-5 w-5 text-[#596B3F]" />,
    skills: [
      "Microsoft SQL Server",
      "SQL",
      "Database Design",
      "Database Management",
      "Data Integration",
    ],
  },
  {
    id: "tools",
    name: "Development Tools",
    shortLabel: "Tools",
    subtitle: "أدوات التطوير والاختبار",
    icon: <Wrench className="h-5 w-5 text-[#596B3F]" />,
    skills: [
      "Git",
      "GitHub",
      "Visual Studio",
      "Visual Studio Code",
      "Postman",
      "API Testing",
      "Version Control",
    ],
  },
];

const SkillGroupCard: React.FC<{ cat: SkillCategory }> = ({ cat }) => (
  <GlassCard
    glowColor={cat.featured ? "cyan" : "blue"}
    className={`flex flex-col space-y-5 ${
      cat.featured
        ? "border-[#596B3F]/40 bg-[#F7F8F4] shadow-md shadow-[#3F4D2F]/8"
        : "border-[#E9ECE5] bg-white"
    }`}
  >
    <div className="flex items-start justify-between gap-3 border-b border-[#E9ECE5] pb-4">
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`p-2.5 rounded-xl border shrink-0 ${
            cat.featured
              ? "bg-white border-[#87966A]/45"
              : "bg-[#EEF2E8] border-[#87966A]/25"
          }`}
        >
          {cat.icon}
        </div>
        <div className="min-w-0">
          <h3
            dir="ltr"
            className="text-base sm:text-lg font-bold text-[#20251D] leading-snug text-right"
          >
            {cat.name}
          </h3>
          <p className="text-xs text-[#697064] mt-0.5">{cat.subtitle}</p>
        </div>
      </div>

      {cat.featured && (
        <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-[#87966A]/45 text-[#3F4D2F]">
          التخصص الأساسي
        </span>
      )}
    </div>

    <div dir="ltr" className="flex flex-wrap gap-2.5 pt-1">
      {cat.skills.map((skill) => (
        <span
          key={skill}
          className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 border ${
            cat.featured
              ? "bg-white border-[#87966A]/35 text-[#20251D] hover:border-[#596B3F] hover:bg-[#EEF2E8]/60"
              : "bg-[#F7F8F4] border-[#E9ECE5] text-[#20251D] hover:border-[#87966A]/60 hover:bg-[#EEF2E8]/40"
          }`}
        >
          <CheckCircle
            className={`h-3.5 w-3.5 shrink-0 ${
              cat.featured ? "text-[#3F4D2F]" : "text-[#596B3F]"
            }`}
          />
          <span>{skill}</span>
        </span>
      ))}
    </div>
  </GlassCard>
);

export const Skills = () => {
  const [activeTab, setActiveTab] = useState<string>("all");

  const featuredCategories = skillCategories.filter((cat) => cat.featured);
  const secondaryCategories = skillCategories.filter((cat) => !cat.featured);
  const selectedCategory = skillCategories.find((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="relative py-24 bg-white overflow-hidden">
      {/* Subtle Ambient Olive Glow */}
      <div className="pointer-events-none absolute left-1/3 top-1/4 h-96 w-96 rounded-full bg-[#87966A]/10 blur-[140px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionTitle
          badge="القدرات والتقنيات"
          title="الترسانة البرمجية والمهارات التقنية"
          subtitle="مجموعات مهارات منظمة تركز على الذكاء الاصطناعي والأتمتة، إلى جانب هندسة البرمجيات وتطوير التطبيقات والأنظمة"
        />

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12">
          <button
            onClick={() => setActiveTab("all")}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
              activeTab === "all"
                ? "bg-[#596B3F] text-white shadow-md shadow-[#3F4D2F]/15"
                : "bg-[#F7F8F4] border border-[#E9ECE5] text-[#697064] hover:text-[#20251D] hover:border-[#87966A]/60"
            }`}
          >
            الكل
          </button>
          {skillCategories.map((cat) => {
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-[#596B3F] text-white shadow-md shadow-[#3F4D2F]/15 [&>svg]:text-white"
                    : cat.featured
                    ? "bg-[#EEF2E8] border border-[#87966A]/45 text-[#3F4D2F] hover:border-[#596B3F]"
                    : "bg-[#F7F8F4] border border-[#E9ECE5] text-[#697064] hover:text-[#20251D] hover:border-[#87966A]/60"
                }`}
              >
                {cat.icon}
                <span dir="ltr">{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Layout */}
        {activeTab === "all" ? (
          <div className="space-y-6">
            {/* Primary Specialization Row: AI & Automation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {featuredCategories.map((cat) => (
                <SkillGroupCard key={cat.id} cat={cat} />
              ))}
            </div>

            {/* Supporting Engineering Groups */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {secondaryCategories.map((cat) => (
                <SkillGroupCard key={cat.id} cat={cat} />
              ))}
            </div>
          </div>
        ) : (
          selectedCategory && (
            <div className="max-w-3xl mx-auto">
              <SkillGroupCard cat={selectedCategory} />
            </div>
          )
        )}
      </div>
    </section>
  );
};
