import { useState } from "react";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { journeySteps } from "@/data/skillorbit-data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

export function LearningJourney() {
  const [activeStep, setActiveStep] = useState(2); // AI Mock Interview highlighted by default
  const step = journeySteps[activeStep] ?? journeySteps[0]!;

  return (
    <section id="journey" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Your learning journey"
          title="From first lesson to dream offer"
          description="One guided path — SkillOrbit carries you through every stage and proves your skills along the way."
        />

        {/* Step rail */}
        <div className="reveal mt-12 grid grid-cols-4 gap-2 sm:gap-4">
          {journeySteps.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveStep(i)}
              aria-pressed={activeStep === i}
              className="group flex flex-col items-center gap-3"
            >
              <span
                className={cn(
                  "relative flex h-12 w-12 items-center justify-center rounded-2xl transition-all sm:h-14 sm:w-14",
                  activeStep === i
                    ? "bg-gradient-brand scale-110 text-white shadow-lg shadow-violet/30"
                    : "border border-border bg-white text-navy-soft group-hover:border-royal/40 group-hover:text-royal",
                )}
              >
                <s.icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
                {s.id === "interview" && (
                  <span className="animate-pulse-ring absolute inset-0 rounded-2xl" />
                )}
              </span>
              <span
                className={cn(
                  "hidden text-center text-xs font-bold sm:block",
                  activeStep === i ? "text-navy" : "text-navy-soft",
                )}
              >
                {s.label.split("· ")[1]}
              </span>
              {activeStep === i && (
                <span className="bg-gradient-brand h-1 w-10 rounded-full" aria-hidden />
              )}
            </button>
          ))}
        </div>

        {/* Active step panel */}
        <div className="reveal mt-10 overflow-hidden rounded-3xl border border-border bg-gradient-brand-soft">
          <div className="grid gap-8 p-8 sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-xs font-extrabold tracking-widest text-royal uppercase">
                {step.label}
              </p>
              <h3 className="font-display mt-3 flex items-center gap-3 text-2xl font-extrabold text-navy sm:text-3xl">
                {step.title}
                {step.highlight && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-violet shadow-sm">
                    <Sparkles className="h-3 w-3" />
                    {step.highlight}
                  </span>
                )}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-navy-soft">
                {step.description}
              </p>
              <a
                href="#ai"
                className="group mt-6 inline-flex items-center gap-2 rounded-xl bg-navy px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-soft"
              >
                Try it now
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Checklist card */}
            <div className="rounded-2xl border border-border bg-white p-6 shadow-sm">
              <p className="text-xs font-extrabold tracking-widest text-navy-soft uppercase">
                What you get
              </p>
              <ul className="mt-4 space-y-3">
                {journeySteps.map((s, i) => (
                  <li key={s.id} className="flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
                        i <= activeStep ? "bg-gradient-brand text-white" : "bg-sky-soft text-navy-soft/50",
                      )}
                    >
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    <span
                      className={cn(
                        "text-sm font-semibold",
                        i === activeStep ? "text-navy" : "text-navy-soft",
                      )}
                    >
                      {s.label.split("· ")[1]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
