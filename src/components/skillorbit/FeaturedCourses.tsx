import { useMemo, useState } from "react";
import { ArrowRight, Clock, PlayCircle, Star, Users } from "lucide-react";
import { courseCategories, featuredCourses } from "@/data/skillorbit-data";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

const tagStyles: Record<string, string> = {
  Bestseller: "bg-amber-300 text-amber-950",
  New: "bg-white text-royal",
  Trending: "bg-white text-violet",
};

export function FeaturedCourses() {
  const [active, setActive] = useState("all");

  const filtered = useMemo(
    () =>
      active === "all"
        ? featuredCourses
        : featuredCourses.filter((c) => c.category === active),
    [active],
  );

  return (
    <section id="courses" className="bg-gradient-brand-soft py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured courses"
          title="Learn from the best, at your pace"
          description="Hand-picked courses with the highest completion and hiring rates on SkillOrbit."
        />

        {/* Category filter */}
        <div className="reveal mt-10 flex flex-wrap justify-center gap-2">
          {[{ id: "all", name: "All courses" }, ...courseCategories].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              aria-pressed={active === cat.id}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-bold transition-all",
                active === cat.id
                  ? "bg-gradient-brand text-white shadow-md shadow-violet/25"
                  : "border border-border bg-white text-navy-soft hover:border-royal/40 hover:text-navy",
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course, i) => (
            <article
              key={course.id}
              onClick={() => {
                const el = document.getElementById("c-track-container");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="card-lift group flex flex-col overflow-hidden rounded-3xl border border-border bg-white cursor-pointer"
            >
              {/* Cover */}
              <div className="relative h-40 bg-gradient-to-br from-royal via-violet to-royal">
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-25 [background-image:radial-gradient(circle_at_20%_20%,white_1.5px,transparent_1.5px)] [background-size:18px_18px]"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-4xl font-extrabold text-white/90">
                    {course.categoryLabel.split(" ")[0]}
                  </span>
                </div>
                {course.tag && (
                  <span
                    className={cn(
                      "absolute top-3 left-3 rounded-full px-3 py-1 text-[11px] font-extrabold",
                      tagStyles[course.tag],
                    )}
                  >
                    {course.tag}
                  </span>
                )}
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-white backdrop-blur">
                  <PlayCircle className="h-3.5 w-3.5" />
                  Preview
                </span>
              </div>

              {/* Body */}
              <div className="flex flex-1 flex-col p-5">
                <p className="text-[11px] font-extrabold tracking-widest text-royal uppercase">
                  {course.categoryLabel}
                </p>
                <h3 className="font-display mt-2 text-base leading-snug font-bold text-navy">
                  {course.title}
                </h3>
                <p className="mt-1.5 text-xs font-semibold text-navy-soft">
                  by {course.instructor}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-navy-soft">
                  <span className="inline-flex items-center gap-1 text-amber-600">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    {course.rating}
                    <span className="font-medium text-navy-soft">({course.reviews.toLocaleString("en-IN")})</span>
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5" />
                    {course.learners}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {course.duration} · {course.lessons} lessons
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border/70 pt-4">
                  <div>
                    <span className="font-display text-lg font-extrabold text-navy">
                      ₹{course.price.toLocaleString("en-IN")}
                    </span>
                    <span className="ml-2 text-xs font-semibold text-navy-soft line-through">
                      ₹{course.originalPrice.toLocaleString("en-IN")}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      const el = document.getElementById("c-track-container");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="rounded-lg bg-sky-soft px-3 py-1.5 text-xs font-extrabold text-royal transition-colors group-hover:bg-royal group-hover:text-white"
                  >
                    Start Course & AI Track
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-10 text-center">
          <a
            href="#journey"
            className="inline-flex items-center gap-2 rounded-xl border border-royal/30 bg-white px-6 py-3 text-sm font-bold text-royal transition-colors hover:bg-royal hover:text-white"
          >
            Browse all 700+ courses
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
