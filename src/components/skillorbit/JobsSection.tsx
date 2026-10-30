import { ArrowRight, BadgeCheck, MapPin } from "lucide-react";
import { jobs } from "@/data/skillorbit-data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

export function JobsSection() {
  return (
    <section id="jobs" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Jobs & careers"
          title="Turn skills into offers"
          description="Fresh-graduate friendly roles from SkillOrbit hiring partners, matched to the skills you've verified on the platform."
        />

        <div className="reveal mt-12 grid gap-5 sm:grid-cols-2">
          {jobs.map((job) => (
            <article
              key={job.id}
              className="card-lift group flex items-start gap-4 rounded-3xl border border-border bg-white p-6"
            >
              <span
                className={cn(
                  "font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold",
                  job.logoTint,
                )}
              >
                {job.logoText}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-base font-bold text-navy">{job.role}</h3>
                  {job.urgent && (
                    <span className="rounded-full bg-rose-500/10 px-2.5 py-0.5 text-[10px] font-extrabold tracking-wide text-rose-600 uppercase">
                      Actively hiring
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-sm font-semibold text-navy-soft">{job.company}</p>

                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-navy-soft">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {job.location}
                  </span>
                  <span>{job.type}</span>
                  <span>{job.experience}</span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <p className="font-display text-base font-extrabold text-royal">{job.salary}</p>
                  <button
                    type="button"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-sky-soft px-4 py-2 text-xs font-bold text-royal transition-colors group-hover:bg-royal group-hover:text-white"
                  >
                    View role
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#ai"
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-brand px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet/25 transition-transform hover:scale-[1.03]"
          >
            Browse all jobs
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-navy-soft">
            <BadgeCheck className="h-4 w-4 text-royal" />
            Verified skill badges boost your profile ranking
          </p>
        </div>
      </div>
    </section>
  );
}
