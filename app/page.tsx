import AnimatedBackground from "@/components/AnimatedBackground";
import Splash from "@/components/Splash";
import Hero from "@/components/Hero";
import ImpactStrip from "@/components/ImpactStrip";
import Experience from "@/components/Experience";
import { Award, Cpu, GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <main className="relative overflow-x-clip bg-[#030303] text-zinc-100">
      <Splash />
      <AnimatedBackground />

      <Hero />
      <ImpactStrip />

      <section className="border-y border-white/10 bg-white/[0.02] py-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-4 px-6 sm:px-10">
          {["Python", "OpenCV", "YOLO", "TypeScript", "ServiceNow", "SEO"].map((skill) => (
            <span key={skill} className="rounded-full border border-white/10 bg-black/25 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-zinc-300 sm:text-sm">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <Experience />

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:px-10 md:grid-cols-2" id="education">
        <div>
          <h2 className="mb-8 flex items-center gap-2 text-2xl font-semibold text-white">
            <GraduationCap className="text-sky-300" /> Education
          </h2>
          <div className="space-y-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-lg font-semibold text-white">Nagarjuna College of Engineering and Technology</h3>
              <p className="mb-1 mt-2 text-sm text-sky-200">Bachelor of Engineering, Artificial Intelligence</p>
              <p className="text-sm text-zinc-500">2023 - 2027</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <h3 className="text-lg font-semibold text-white">Burn Hall School</h3>
              <p className="text-sm text-zinc-500">Secondary Education</p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="mb-8 flex items-center gap-2 text-2xl font-semibold text-white">
            <Award className="text-sky-300" /> Certifications
          </h2>
          <div className="grid grid-cols-1 gap-4">
            {[
              "OCI 2025 Certified AI Foundations Associate",
              "Unity Certified",
              "Cyber Security & Privacy"
            ].map((cert) => (
              <div key={cert} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 text-zinc-300">
                <div className="h-2 w-2 rounded-full bg-sky-300" />
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-gradient-to-b from-transparent to-sky-400/5 px-6 py-20 text-center sm:px-10">
        <Cpu className="mx-auto mb-6 text-sky-300" size={38} />
        <h2 className="mb-4 text-3xl font-semibold text-white">Let&apos;s build something scalable.</h2>
        <p className="mx-auto mb-8 max-w-2xl text-sm leading-7 text-zinc-400 sm:text-base">
          Currently exploring AI/ML, scalable systems, and practical product design that creates measurable outcomes.
        </p>
        <div className="flex justify-center gap-4 text-sm text-zinc-500">
          <span>naumans528@gmail.com</span>
          <span>•</span>
          <span>Bengaluru, India</span>
        </div>
        <p className="mt-10 text-xs uppercase tracking-[0.18em] text-zinc-600">Nauman Shah Portfolio</p>
      </footer>
    </main>
  );
}