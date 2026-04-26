"use client";

import { motion } from "framer-motion";
import { ArrowDownRight, Download, Linkedin, Mail } from "lucide-react";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative flex min-h-screen items-center px-6 py-28 sm:px-10" id="hero">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_22%_18%,rgba(56,189,248,0.18),transparent_38%),radial-gradient(circle_at_78%_72%,rgba(14,165,233,0.12),transparent_40%)]" />
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9, duration: 0.7, ease: "easeOut" }}
        >
          <span className="mb-6 inline-flex rounded-full border border-sky-300/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-sky-200">
            Available for internships and collaborations
          </span>
          <h1 className="text-5xl font-semibold leading-tight text-white sm:text-6xl md:text-7xl">
            Nauman Shah
          </h1>
          <p className="mt-5 max-w-2xl text-base font-medium text-zinc-300 sm:text-lg">
            AI &amp; Machine Learning Student | Google Student Ambassador | SEO Specialist
          </p>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
            AI/ML student at Nagarjuna College of Engineering and Technology, creator of TrafficOS, and ServiceNow Trainee at ToriiMinds. I build high-impact products where intelligent systems, content growth, and execution quality intersect.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollTo("experience")}
              className="inline-flex items-center gap-2 rounded-full bg-sky-300 px-6 py-3 text-sm font-semibold text-black transition hover:bg-sky-200"
            >
              Explore Experience
              <ArrowDownRight size={18} />
            </button>
            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-zinc-100 transition hover:border-sky-200/40 hover:bg-white/10"
            >
              Download Resume
              <Download size={17} />
            </a>
          </div>

          <div className="mt-9 flex items-center gap-5 text-zinc-400">
            <a
              href="mailto:naumans528@gmail.com"
              className="transition hover:text-sky-200"
              aria-label="Send email to Nauman"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://linkedin.com/in/nauman-shah"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-sky-200"
              aria-label="Open LinkedIn profile"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.15, duration: 0.65, ease: "easeOut" }}
          className="rounded-3xl border border-white/10 bg-black/30 p-7 backdrop-blur-xl"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500">Now Building</p>
          <h2 className="mt-3 text-xl font-semibold text-white">TrafficOS and AI-first campus ecosystems</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            Focused on smart mobility, developer education, and scalable systems that convert experiments into real outcomes.
          </p>
          <div className="mt-7 space-y-3 text-sm text-zinc-300">
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">Computer Vision + Optimization</div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">ServiceNow Workflow Automation</div>
            <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">Growth SEO for media platforms</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}