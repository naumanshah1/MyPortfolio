"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Bot, Trophy, TrendingUp } from "lucide-react";

type ImpactItem = {
  title: string;
  subtitle: string;
  description: string;
  icon: ReactNode;
};

const impacts: ImpactItem[] = [
  {
    icon: <Trophy className="text-sky-300" size={18} />,
    title: "3rd Place State Hackathon",
    subtitle: "TrafficOS",
    description: "Designed an AI-powered traffic operating system blending computer vision and decision support.",
  },
  {
    icon: <TrendingUp className="text-sky-300" size={18} />,
    title: "25-30% SEO Increase",
    subtitle: "Organic Growth",
    description: "Scaled Good Morning Kashmir discoverability with technical SEO and content architecture upgrades.",
  },
  {
    icon: <Bot className="text-sky-300" size={18} />,
    title: "Led Gemini AI Movement",
    subtitle: "Campus Activation",
    description: "Drove AI adoption through workshops, community events, and hands-on student learning initiatives.",
  },
];

export default function ImpactStrip() {
  return (
    <section className="relative z-10 px-6 pb-12 sm:px-10">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 md:grid-cols-3">
        {impacts.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * idx, duration: 0.55, ease: "easeOut" }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:border-sky-200/40"
          >
            <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
              <div className="h-full w-full bg-[radial-gradient(circle_at_10%_5%,rgba(56,189,248,0.16),transparent_45%)]" />
            </div>
            <div className="relative z-10">
              <div className="mb-5 inline-flex rounded-xl border border-white/15 bg-white/5 p-3">
                {item.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-sky-200">
                {item.subtitle}
              </p>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
