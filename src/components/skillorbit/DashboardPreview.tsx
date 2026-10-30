import { ArrowRight, CalendarDays, PlayCircle, Star } from "lucide-react";
import {
  activityFeed,
  dashboardStats,
  enrolledCourses,
  upcomingEvents,
} from "@/data/skillorbit-data";
import { SectionHeading } from "./SectionHeading";

export function DashboardPreview() {
  return (
    <section id="dashboard" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Your dashboard"
          title="One home for your entire journey"
          description="Streaks, progress, ranks and upcoming events — everything tracked automatically as you learn."
        />

        <div className="reveal mt-12 overflow-hidden rounded-3xl border border-border shadow-xl shadow-navy/5">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-border bg-sky-soft px-5 py-3">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
            <span className="ml-4 rounded-lg bg-white px-4 py-1 text-xs font-semibold text-navy-soft">
              app.skillorbit.in/dashboard
            </span>
          </div>

          {/* App content */}
          <div className="grid gap-6 bg-gradient-brand-soft p-6 sm:p-8 lg:grid-cols-3">
            {/* Stats row */}
            <div className="lg:col-span-3">
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {dashboardStats.map((stat) => (
                  <div
                    key={stat.id}
                    className="rounded-2xl border border-border bg-white p-4 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[11px] font-extrabold tracking-wide text-navy-soft uppercase">
                        {stat.label}
                      </p>
                      <stat.icon className="h-4 w-4 text-royal" />
                    </div>
                    <p className="font-display mt-2 text-2xl font-extrabold text-navy">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Enrolled courses */}
            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm lg:col-span-2">
              <div className="flex items-center justify-between">
                <p className="font-display text-sm font-bold text-navy">Continue learning</p>
                <a href="#courses" className="text-xs font-bold text-royal hover:underline">
                  View all
                </a>
              </div>
              <ul className="mt-4 space-y-4">
                {enrolledCourses.map((course) => (
                  <li key={course.id}>
                    <div className="flex items-center justify-between text-sm">
                      <p className="font-bold text-navy">{course.name}</p>
                      <span className="text-xs font-extrabold text-royal">{course.progress}%</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-sky-soft">
                      <div
                        className="bg-gradient-brand h-full rounded-full"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                    <p className="mt-1 flex items-center gap-1.5 text-[11px] font-semibold text-navy-soft">
                      <PlayCircle className="h-3 w-3" />
                      Next: {course.next}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            {/* Upcoming events */}
            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm">
              <p className="font-display text-sm font-bold text-navy">Upcoming</p>
              <ul className="mt-4 space-y-3.5">
                {upcomingEvents.map((event) => (
                  <li key={event.id} className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-lavender text-violet">
                      <event.icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="text-xs leading-snug font-bold text-navy">{event.title}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] font-semibold text-navy-soft">
                        <CalendarDays className="h-3 w-3" />
                        {event.time}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Activity */}
            <div className="rounded-2xl border border-border bg-white p-5 shadow-sm lg:col-span-3">
              <div className="flex items-center justify-between">
                <p className="font-display text-sm font-bold text-navy">Recent activity</p>
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-extrabold text-amber-600">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  Top 5% this week
                </span>
              </div>
              <ul className="mt-3 grid gap-2 sm:grid-cols-3">
                {activityFeed.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between rounded-xl bg-sky-soft px-3.5 py-2.5 text-xs font-semibold text-navy"
                  >
                    <span className="pr-2">{item.text}</span>
                    <span className={`font-extrabold ${item.tone}`}>{item.score}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* CTA band */}
        <div className="reveal mt-12 flex flex-col items-center justify-between gap-6 rounded-3xl bg-navy px-8 py-10 text-center sm:flex-row sm:text-left">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-white">
              Ready to start your orbit?
            </h3>
            <p className="mt-2 text-sm text-white/70">
              Join 2.4 million students learning, competing and getting hired on SkillOrbit.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap justify-center gap-3">
            <a
              href="#"
              className="bg-gradient-brand inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet/30 transition-transform hover:scale-[1.03]"
            >
              Create free account
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#courses"
              className="inline-flex items-center rounded-xl border border-white/20 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
            >
              Explore courses
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
