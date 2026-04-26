import { ArrowUpRight, Globe, ShieldCheck, Workflow } from "lucide-react";

const projects = [
  {
    name: "TrafficOS",
    status: "Active",
    language: "Python / CV",
    label: "Build v1.0",
    description: "AI traffic operating system that blends computer vision and optimization for smarter flow decisions.",
    accent: "bg-gradient-to-br from-indigo-500/20 to-sky-500/10",
    icon: Workflow,
  },
  {
    name: "SEO Growth Engine",
    status: "Stable",
    language: "TypeScript / CMS",
    label: "Build v1.0",
    description: "Technical SEO and content architecture work that helped raise organic traffic by 25-30%.",
    accent: "bg-gradient-to-br from-emerald-500/20 to-cyan-500/10",
    icon: Globe,
  },
  {
    name: "Gemini Campus Movement",
    status: "Active",
    language: "Community / Events",
    label: "Build v1.0",
    description: "Student activation system for AI learning, workshops, hackathons, and product feedback loops.",
    accent: "bg-gradient-to-br from-amber-500/20 to-indigo-500/10",
    icon: ShieldCheck,
  },
];

export default function Projects() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10" id="projects">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">Data Modules</p>
          <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Project cards with command center density</h2>
        </div>
        <p className="hidden max-w-md text-right text-sm leading-6 text-zinc-400 md:block">
          Hover to reveal a soft radial glow. Status, language, and version metadata are displayed like production modules.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {projects.map((project) => {
          const Icon = project.icon;
          return (
            <article
              key={project.name}
              className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-white/[0.03] p-5 backdrop-blur-md transition hover:-translate-y-1 hover:border-indigo-400/40"
            >
              <div className={`pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.18),transparent_55%)] ${project.accent}`} />
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-black/40 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">
                    <span className={`h-1.5 w-1.5 rounded-full ${project.status === "Active" ? "bg-emerald-400" : "bg-amber-400"}`} />
                    Status: {project.status}
                  </div>
                  <h3 className="text-xl font-semibold text-white">{project.name}</h3>
                  <p className="text-sm leading-7 text-zinc-400">{project.description}</p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-black/45 p-3 text-indigo-300">
                  <Icon size={18} />
                </div>
              </div>

              <div className="relative z-10 mt-6 flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-zinc-800 bg-black/30 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300">
                  Primary Language: {project.language}
                </span>
              </div>

              <div className="relative z-10 mt-6 flex items-center justify-between border-t border-zinc-800 pt-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">{project.label}</span>
                <ArrowUpRight className="text-zinc-500 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" size={16} />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
