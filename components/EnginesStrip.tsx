import { ENGINES } from "@/app/data";
import { EngineLogo } from "./icons";

export default function EnginesStrip() {
  return (
    <section className="border-t border-border/40 py-14">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-center text-sm font-medium uppercase tracking-wider text-muted">
          One client for every database
        </p>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          {ENGINES.map((engine) => (
            <li
              key={engine.name}
              className="flex items-center gap-3 rounded-2xl border border-border bg-surface/50 px-5 py-3 transition-colors hover:border-accent/40 hover:bg-surface"
            >
              <EngineLogo name={engine.logo} className="h-8 w-8 shrink-0" />
              <span className="font-semibold">{engine.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
