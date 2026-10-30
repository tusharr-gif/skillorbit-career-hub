import { ArrowUpRight } from "lucide-react";
import { courseCategories } from "@/data/skillorbit-data";
import { SectionHeading } from "./SectionHeading";

export function CourseCategories() {
  return (
    <section id="categories" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Explore by category"
          title="Find the skill that moves your career"
          description="Six curated tracks, each with structured paths, hands-on labs and hiring-aligned projects."
        />

        <div className="reveal mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courseCategories.map((cat) => (
            <a
              key={cat.id}
              href="#courses"
              className="card-lift group relative overflow-hidden rounded-3xl border border-border bg-white p-6"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gradient-brand-soft opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="flex items-start justify-between">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${cat.tint}`}
                >
                  <cat.icon className="h-6 w-6" strokeWidth={2} />
                </span>
                <ArrowUpRight className="h-5 w-5 text-navy-soft/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-royal" />
              </div>
              <h3 className="font-display mt-5 text-lg font-bold text-navy">{cat.name}</h3>
              <p className="mt-2 text-sm font-medium text-navy-soft">
                {cat.courses} courses · {cat.learners} learners
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
