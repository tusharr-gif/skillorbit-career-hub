import { useState } from "react";
import { ArrowRight, MapPin, Timer, Trophy, Users } from "lucide-react";
import { hackathons, internships } from "@/data/skillorbit-data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

type Tab = "internships" | "hackathons";

export function InternshipsHackathons() {
  const [tab, setTab] = useState<Tab>("internships");

  return (
    <section id="opportunities" className="bg-gradient-brand-soft py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Internships & hackathons"
          title="Get real experience, while you study"
          description="Verified internships from hiring partners and national-level hackathons — apply in one click."
        />

        {/* Tabs */}
        <div className="reveal mt-10 flex justify-center">
          <div className="inline-flex rounded-2xl border border-border bg-white p-1.5 shadow-sm">
            {(
              [
                { id: "internships", label: "Featured Internships" },
                { id: "hackathons", label: "Live Hackathons" },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                aria-pressed={tab === t.id}
                className={cn(
                  "rounded-xl px-5 py-2.5 text-sm font-bold transition-all",
                  tab === t.id
                    ? "bg-gradient-brand text-white shadow-md shadow-violet/25"
                    : "text-navy-soft hover:text-navy",
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="reveal mt-10">
          {tab === "internships" ? (
            <div className="grid gap-5 md:grid-cols-2">
              {internships.map((it) => (
                <article
                  key={it.id}
                  className="card-lift rounded-3xl border border-border bg-white p-6"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={cn(
                        "font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-extrabold",
                        it.logoTint,
                      )}
                    >
                      {it.logoText}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-base font-bold text-navy">
                            {it.role}
                          </h3>
                          <p className="text-sm font-semibold text-navy-soft">{it.company}</p>
                        </div>
                        <span className="shrink-0 rounded-full bg-royal/10 px-3 py-1 text-[11px] font-extrabold text-royal">
                          {it.mode}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-navy-soft">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          {it.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Timer className="h-3.5 w-3.5" />
                          {it.duration}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {it.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-lg bg-sky-soft px-2.5 py-1 text-[11px] font-bold text-navy"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-4">
                        <div>
                          <p className="font-display text-base font-extrabold text-navy">
                            {it.stipend}
                          </p>
                          <p className="text-[11px] font-semibold text-navy-soft">
                            {it.posted} · {it.applicants.toLocaleString("en-IN")} applicants
                          </p>
                        </div>
                        <button
                          type="button"
                          className="group inline-flex items-center gap-1.5 rounded-xl bg-navy px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-royal"
                        >
                          Apply now
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-3">
              {hackathons.map((h) => (
                <article
                  key={h.id}
                  className="card-lift flex flex-col rounded-3xl border border-border bg-white p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-violet/10 px-3 py-1 text-[11px] font-extrabold text-violet">
                      <Trophy className="h-3.5 w-3.5" />
                      {h.prize} pool
                    </span>
                    <span className="rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-extrabold text-amber-600">
                      {h.daysLeft}d left
                    </span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-bold text-navy">{h.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-navy-soft">{h.theme}</p>

                  <dl className="mt-4 space-y-2 text-xs font-semibold text-navy-soft">
                    <div className="flex justify-between">
                      <dt>Participants</dt>
                      <dd className="text-navy">{h.participants.toLocaleString("en-IN")}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Team size</dt>
                      <dd className="text-navy">{h.teamSize}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Deadline</dt>
                      <dd className="text-navy">{h.deadline}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Mode</dt>
                      <dd className="text-navy">{h.mode}</dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    className="group mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-royal/30 px-4 py-2.5 text-xs font-bold text-royal transition-colors hover:bg-royal hover:text-white"
                  >
                    Register your team
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>

        <p className="reveal mt-8 text-center text-sm font-semibold text-navy-soft">
          <Users className="mr-1.5 inline h-4 w-4 text-royal" />
          18,500+ opportunities posted this year — new ones every day.
        </p>
      </div>
    </section>
  );
}
