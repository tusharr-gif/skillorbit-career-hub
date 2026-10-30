import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { StudentDashboard } from "@/components/skillorbit/StudentDashboard";
import { CourseCategories } from "@/components/skillorbit/CourseCategories";
import { FeaturedCourses } from "@/components/skillorbit/FeaturedCourses";
import { UnstopOpportunitiesHub } from "@/components/skillorbit/UnstopOpportunitiesHub";
import { Footer } from "@/components/skillorbit/Footer";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Student Career Hub — Unstop Style Talent & Learning Ecosystem" },
      {
        name: "description",
        content:
          "SkillOrbit Student Career Hub — track courses, AI mock interviews, internships and career progress.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();

  return (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main>
        {/* Direct Student Dashboard */}
        <StudentDashboard />

        {/* Explore Hub Catalog below */}
        <div className="border-t border-border bg-white pt-12 pb-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
            <UnstopOpportunitiesHub
              pageTitle="Campus Opportunities & Competitions"
              pageSubtitle="Direct 1-click applications for verified corporate internships, hackathons, and fresher jobs"
            />
            <CourseCategories />
            <FeaturedCourses />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
