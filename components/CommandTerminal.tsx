"use client";

import { useMemo, useState } from "react";

type TerminalLine = {
  kind: "output" | "command";
  text: string;
};

const COMMANDS: Record<string, string[]> = {
  help: ["ls", "contact", "whoami", "clear"],
  ls: ["about.md", "skills/", "experience.log", "resume.pdf"],
  contact: ["email: naumans528@gmail.com", "linkedin: /in/nauman-shah"],
  whoami: ["Nauman Shah - AI/ML student, Google Student Ambassador, SEO specialist."],
};

export default function CommandTerminal() {
  const [input, setInput] = useState("");
  const [lines, setLines] = useState<TerminalLine[]>([
    { kind: "output", text: "Command Center initialized. Type help for commands." },
    { kind: "output", text: "Status: online | Mode: focus | Access: local" },
  ]);

  const prompt = useMemo(() => "nauman@portfolio:~$", []);

  const runCommand = () => {
    const command = input.trim().toLowerCase();
    if (!command) return;

    if (command === "clear") {
      setLines([]);
      setInput("");
      return;
    }

    const response = COMMANDS[command] ?? [`Unknown command: ${command}`, "Try: help"];
    setLines((current) => [
      ...current,
      { kind: "command", text: `${prompt} ${command}` },
      ...response.map((text) => ({ kind: "output" as const, text })),
    ]);
    setInput("");
  };

  return (
    <section className="rounded-3xl border border-zinc-800 bg-white/[0.03] p-5 shadow-2xl shadow-black/20 backdrop-blur-md sm:p-6">
      <div className="mb-4 flex items-center justify-between border-b border-zinc-800 pb-3">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-zinc-500">Command Terminal</p>
          <p className="mt-1 text-sm text-zinc-400">Use ls or contact to inspect the portfolio</p>
        </div>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300">
          ACTIVE
        </span>
      </div>

      <div className="space-y-2 rounded-2xl border border-zinc-800 bg-black/40 p-4 font-mono text-sm leading-7 text-zinc-300">
        {lines.map((line, index) => (
          <div key={`${line.kind}-${index}`} className={line.kind === "command" ? "text-sky-200" : "text-zinc-300"}>
            {line.text}
          </div>
        ))}
        <label className="flex items-center gap-3 border-t border-zinc-800 pt-3 text-sky-200">
          <span className="shrink-0">{prompt}</span>
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                runCommand();
              }
            }}
            className="w-full bg-transparent text-zinc-100 outline-none placeholder:text-zinc-600"
            placeholder="type a command..."
            spellCheck={false}
          />
        </label>
      </div>
    </section>
  );
}
