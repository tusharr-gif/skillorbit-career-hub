import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Play,
  Search,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";
import { heroStats, partnerNames, searchSuggestions } from "@/data/skillorbit-data";

export function Hero() {
  const [query, setQuery] = useState("");

  const suggestions = query
    ? searchSuggestions.filter((s) => s.toLowerCase().includes(query.toLowerCase())).slice(0, 4)
    : [];

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Ambient gradient blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--violet)_16%,transparent),transparent_70%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-40 left-[-12%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--royal)_14%,transparent),transparent_70%)] blur-2xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8 lg:pt-24 lg:pb-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Copy + search */}
          <div>
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-violet/20 bg-lavender/60 px-4 py-1.5 text-xs font-bold text-violet">
              <Sparkles className="h-3.5 w-3.5" />
              India's all-in-one student career platform
            </div>

            <h1
              className="animate-fade-up font-display mt-5 text-4xl leading-[1.1] font-extrabold tracking-tight text-navy sm:text-5xl lg:text-[3.4rem]"
              style={{ animationDelay: "80ms" }}
            >
              Discover Your Potential.
              <br />
              <span className="text-gradient-brand">Build Your Future.</span>
            </h1>

            <p
              className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-navy-soft sm:text-lg"
              style={{ animationDelay: "160ms" }}
            >
              Courses, practice arenas, hackathons, internships and AI mock interviews —
              everything you need to go from student to hired, in one orbit.
            </p>

            {/* Search bar */}
            <div
              className="animate-fade-up mt-8 max-w-xl"
              style={{ animationDelay: "240ms" }}
            >
              <div className="relative">
                <Search className="absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-navy-soft/60" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search courses, internships, hackathons…"
                  aria-label="Search SkillOrbit"
                  className="w-full rounded-2xl border border-border bg-white py-4 pr-36 pl-12 text-sm font-medium text-navy shadow-lg shadow-navy/5 transition-shadow outline-none placeholder:text-navy-soft/50 focus:ring-4 focus:ring-royal/15"
                />
                <button
                  type="button"
                  className="bg-gradient-brand absolute top-1/2 right-2 -translate-y-1/2 rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-violet/25 transition-transform hover:scale-[1.04] active:scale-95"
                >
                  Search
                </button>
              </div>
              {suggestions.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2 rounded-2xl border border-border bg-white p-3 shadow-lg shadow-navy/5">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setQuery(s)}
                      className="rounded-full bg-sky-soft px-3 py-1.5 text-xs font-semibold text-navy transition-colors hover:bg-lavender"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTAs */}
            <div
              className="animate-fade-up mt-7 flex flex-wrap items-center gap-4"
              style={{ animationDelay: "320ms" }}
            >
              <a
                href="#journey"
                className="bg-gradient-brand group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet/30 transition-transform hover:scale-[1.03] active:scale-95"
              >
                Start Learning Free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#courses"
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-6 py-3.5 text-sm font-bold text-navy shadow-sm transition-colors hover:border-royal/40 hover:bg-sky-soft"
              >
                <Play className="h-4 w-4 text-royal" />
                Explore Courses
              </a>
            </div>

            {/* Stats */}
            <dl
              className="animate-fade-up mt-10 grid max-w-xl grid-cols-2 gap-6 sm:grid-cols-4"
              style={{ animationDelay: "400ms" }}
            >
              {heroStats.map((stat) => (
                <div key={stat.id}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-2xl font-extrabold text-navy">
                    {stat.value}
                  </dd>
                  <dd className="mt-0.5 text-xs font-semibold text-navy-soft">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Visual collage */}
          <div className="relative hidden h-[440px] lg:block" aria-hidden>
            {/* Main card */}
            <div className="animate-float absolute top-0 left-0 w-[290px] rounded-3xl border border-border bg-white p-5 shadow-xl shadow-navy/10">
              <div className="flex items-center gap-3">
                <span className="bg-gradient-brand flex h-11 w-11 items-center justify-center rounded-2xl text-sm font-extrabold text-white">
                  AI
                </span>
                <div>
                  <p className="text-sm font-bold text-navy">AI Mock Interview</p>
                  <p className="text-xs font-medium text-navy-soft">Frontend Engineer · Round 1</p>
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-sky-soft p-4">
                <p className="text-xs leading-relaxed font-semibold text-navy-soft">
                  "Walk me through how you'd optimize a slow React page."
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender px-3 py-1 text-[11px] font-bold text-violet">
                  <Sparkles className="h-3 w-3" />
                  ElevenLabs voice
                </span>
                <span className="font-display text-lg font-extrabold text-royal">81/100</span>
              </div>
            </div>

            {/* Progress card */}
            <div
              className="animate-float-slow absolute top-10 right-0 w-[250px] rounded-3xl border border-border bg-white p-5 shadow-xl shadow-navy/10"
              style={{ "--float-rotate": "1.5deg" } as React.CSSProperties}
            >
              <p className="text-xs font-bold tracking-wide text-navy-soft uppercase">
                This week
              </p>
              <div className="mt-3 space-y-3">
                {[
                  { label: "DSA practice", pct: 82 },
                  { label: "ML course", pct: 64 },
                  { label: "Mock tests", pct: 45 },
                ].map((row) => (
                  <div key={row.label}>
                    <div className="flex justify-between text-[11px] font-bold text-navy">
                      <span>{row.label}</span>
                      <span>{row.pct}%</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-sky-soft">
                      <div
                        className="bg-gradient-brand h-full rounded-full"
                        style={{ width: `${row.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Rating chip */}
            <div
              className="animate-float-slow absolute top-[46%] left-6 flex items-center gap-2 rounded-2xl border border-border bg-white px-4 py-2.5 shadow-lg shadow-navy/10"
              style={{ "--float-rotate": "-2deg" } as React.CSSProperties}
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-xs font-bold text-navy">4.9 · 120k reviews</p>
            </div>

            {/* Certificate chip */}
            <div className="animate-float absolute bottom-16 left-24 flex items-center gap-2.5 rounded-2xl border border-border bg-white px-4 py-3 shadow-lg shadow-navy/10">
              <BadgeCheck className="h-5 w-5 text-royal" />
              <div>
                <p className="text-xs font-bold text-navy">Certificate unlocked</p>
                <p className="text-[10px] font-semibold text-navy-soft">SQL Foundations</p>
              </div>
            </div>

            {/* Hiring chip */}
            <div
              className="animate-float-slow absolute right-4 bottom-2 flex items-center gap-2 rounded-2xl border border-border bg-white px-4 py-2.5 shadow-lg shadow-navy/10"
              style={{ "--float-rotate": "2deg" } as React.CSSProperties}
            >
              <TrendingUp className="h-4 w-4 text-violet" />
              <p className="text-xs font-bold text-navy">3× interview calls</p>
            </div>
          </div>
        </div>

        {/* Partner marquee */}
        <div className="relative mt-16 overflow-hidden border-t border-border/70 pt-8">
          <p className="text-center text-xs font-bold tracking-widest text-navy-soft/70 uppercase">
            Learners placed at 1,200+ companies
          </p>
          <div className="mt-6 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
            <div className="animate-marquee flex w-max items-center gap-14">
              {[...partnerNames, ...partnerNames].map((name, i) => (
                <span
                  key={`${name}-${i}`}
                  className="font-display text-lg font-bold whitespace-nowrap text-navy/35"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
