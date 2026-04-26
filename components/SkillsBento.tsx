import { Code2, Database, LineChart, Layers3, Sparkles, Wrench } from "lucide-react";

const skillTiles = [
  {
    title: "Languages",
    label: "core stack",
    icon: Code2,
    items: ["TypeScript", "Python", "JavaScript", "SQL"],
  },
  {
    title: "AI / Vision",
    label: "models + pipelines",
    icon: Sparkles,
    items: ["OpenCV", "YOLO", "Computer Vision", "Prompt Systems"],
  },
  {
    title: "Growth",
    label: "distribution",
    icon: LineChart,
    items: ["SEO", "Analytics", "Content Systems", "Performance"],
  },
  {
    title: "Platforms",
    label: "enterprise tools",
    icon: Database,
    items: ["ServiceNow", "WordPress", "AdSense", "Google Workspace"],
  },
  {
    title: "Systems",
    label: "build quality",
    icon: Layers3,
    items: ["Automation", "Workflow Design", "Scalable UI", "Information Architecture"],
  },
  {
    title: "Tooling",
    label: "ship faster",
    icon: Wrench,
    items: ["Next.js", "Tailwind", "Framer Motion", "Git"],
  },
];

export default function SkillsBento() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10" id="skills">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">Skills Matrix</p>
          <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Bento grid for high-density signal</h2>
        </div>
        <p className="hidden max-w-md text-right text-sm leading-6 text-zinc-400 md:block">
          Organized for quick scanning. Thin borders, dense data, and a controlled visual hierarchy.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {skillTiles.map((tile) => {
          const Icon = tile.icon;
          return (
            <article
              key={tile.title}
              className="group rounded-2xl border border-zinc-800 bg-white/[0.03] p-5 backdrop-blur-md transition hover:-translate-y-1 hover:border-indigo-400/40"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">{tile.label}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{tile.title}</h3>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-black/40 p-3 text-indigo-300">
                  <Icon size={18} />
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {tile.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-xl border border-zinc-800 bg-black/25 px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
