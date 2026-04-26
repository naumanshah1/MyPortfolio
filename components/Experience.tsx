"use client";

import { motion } from "framer-motion";
import { Briefcase, CalendarDays, ChevronRight } from "lucide-react";

type ExperienceItem = {
  company: string;
  role: string;
  date: string;
  bullets: string[];
  tags: string[];
};

const experiences: ExperienceItem[] = [
  {
    company: "ToriiMinds",
    role: "Trainee",
    date: "September 2025 - Present",
    bullets: [
      "Working as a ServiceNow Trainee focused on enterprise workflow automation and platform fundamentals.",
    ],
    tags: ["ServiceNow", "Enterprise"]
  },
  {
    company: "Google",
    role: "Google Student Ambassador",
    date: "July 2025 - January 2026",
    bullets: [
      "Led the Gemini AI movement on campus.",
      "Served as liaison between Google and NCET.",
      "Organized and facilitated hackathons and technical events."
    ],
    tags: ["Leadership", "AI Advocacy", "Community"]
  },
  {
    company: "Good Morning Kashmir",
    role: "WordPress Developer",
    date: "February 2024 - June 2025",
    bullets: [
      "Developed and managed the official website for Good Morning Kashmir.",
      "Drove SEO strategy resulting in 25-30% increase in organic traffic."
    ],
    tags: ["Full Stack", "SEO", "Performance"]
  },
  {
    company: "Good Morning Kashmir",
    role: "Associate Editor",
    date: "June 2023 - February 2024",
    bullets: [
      "Handled content management and editorial quality.",
      "Optimized articles for AdSense and platform visibility."
    ],
    tags: ["Content Strategy", "Monetization"]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-20 sm:px-10">
      <h2 className="mb-12 flex items-center gap-3 text-3xl font-semibold text-white sm:text-4xl">
        <Briefcase className="text-sky-300" /> Professional Experience
      </h2>

      <div className="relative grid gap-6">
        <div className="absolute left-2 top-0 hidden h-full w-px bg-zinc-800 md:block" />
        {experiences.map((exp, i) => (
          <motion.div
            key={`${exp.company}-${exp.role}`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08, duration: 0.45, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative rounded-2xl border border-zinc-800 bg-white/[0.03] p-6 backdrop-blur-md transition hover:border-indigo-400/40 md:ml-10"
          >
            <span className="absolute -left-[42px] top-8 hidden h-3.5 w-3.5 rounded-full border-2 border-indigo-300/70 bg-[#09090b] md:block" />

            <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-xl font-semibold text-white sm:text-2xl">{exp.role}</h3>
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400 sm:text-sm">{exp.company}</p>
              </div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-500">
                <CalendarDays size={16} /> {exp.date}
              </div>
            </div>

            <ul className="mb-8 space-y-3">
              {exp.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-3 text-sm leading-7 text-zinc-300 sm:text-base">
                  <ChevronRight className="mt-1 shrink-0 text-indigo-300" size={18} />
                    {bullet}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span key={tag} className="rounded-md border border-zinc-800 bg-black/20 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                  #{tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}