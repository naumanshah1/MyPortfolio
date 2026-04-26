import CommandTerminal from "./CommandTerminal";

const aboutStats = [
  { label: "status", value: "building" },
  { label: "focus", value: "AI / growth / systems" },
  { label: "location", value: "Bengaluru, India" },
  { label: "mode", value: "available" },
];

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20 sm:px-10" id="about">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">About Panel</p>
          <h2 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Command center for bio, intent, and context</h2>
        </div>
        <p className="hidden max-w-md text-right text-sm leading-6 text-zinc-400 md:block">
          Designed to feel like an operations console, with modular data blocks and quick actions.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <CommandTerminal />
        </div>

        <div className="grid gap-4 lg:col-span-5 sm:grid-cols-2 lg:grid-cols-2">
          {aboutStats.map((item) => (
            <article
              key={item.label}
              className="rounded-2xl border border-zinc-800 bg-white/[0.03] p-5 backdrop-blur-md"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">{item.label}</p>
              <p className="mt-3 text-lg font-semibold text-white">{item.value}</p>
            </article>
          ))}
          <article className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-indigo-500/15 to-emerald-500/10 p-5 backdrop-blur-md sm:col-span-2 lg:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-500">summary</p>
            <p className="mt-3 text-sm leading-7 text-zinc-300">
              AI/ML student at Nagarjuna College (NCET), creator of TrafficOS, and ServiceNow Trainee at ToriiMinds.
              I build product experiences that combine technical depth with growth execution.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
