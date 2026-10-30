import { ArrowRight, Mic, Sparkles } from "lucide-react";
import { aiFeatures } from "@/data/skillorbit-data";
import { SectionHeading } from "./SectionHeading";

export function AIFeatures() {
  return (
    <section id="ai" className="relative overflow-hidden bg-navy py-20">
      {/* Glow accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--royal)_35%,transparent),transparent_70%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 -bottom-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--violet)_35%,transparent),transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold tracking-widest text-white/70 uppercase">
            AI-powered career development
          </p>
          <h2 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Your unfair advantage, <span className="text-gradient-brand">powered by AI</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/70">
            Four intelligent tools that plan your path, sharpen your interview game and put
            your profile in front of the right recruiters.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {aiFeatures.map((feature, i) => (
            <article
              key={feature.id}
              className="card-lift group rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm"
            >
              <div className="flex items-start justify-between">
                <span
                  className={
                    i % 2 === 0
                      ? "bg-gradient-brand flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-lg shadow-violet/40"
                      : "flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-white"
                  }
                >
                  <feature.icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-bold text-white/70">
                  {feature.stat}
                </span>
              </div>
              <h3 className="font-display mt-5 text-lg font-bold text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {feature.description}
              </p>
            </article>
          ))}
        </div>

        {/* ElevenLabs voice strip */}
        <div className="reveal mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/10 bg-white/[0.06] p-8 backdrop-blur-sm sm:flex-row">
          <div className="flex items-center gap-5">
            <span className="bg-gradient-brand animate-pulse-ring flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white">
              <Mic className="h-7 w-7" />
            </span>
            <div>
              <p className="font-display text-lg font-bold text-white">
                Talk to your AI interviewer — out loud.
              </p>
              <p className="mt-1 flex items-center gap-2 text-sm text-white/70">
                <Sparkles className="h-4 w-4 text-violet" />
                Realistic voice conversations powered by ElevenLabs
              </p>
            </div>
          </div>
          <a
            href="#journey"
            className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-navy transition-transform hover:scale-[1.03]"
          >
            Start a mock interview
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
