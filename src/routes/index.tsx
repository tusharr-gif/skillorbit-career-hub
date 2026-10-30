import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { Hero } from "@/components/skillorbit/Hero";
import { CourseCategories } from "@/components/skillorbit/CourseCategories";
import { FeaturedCourses } from "@/components/skillorbit/FeaturedCourses";
import { LearningJourney } from "@/components/skillorbit/LearningJourney";
import { InternshipsHackathons } from "@/components/skillorbit/InternshipsHackathons";
import { JobsSection } from "@/components/skillorbit/JobsSection";
import { AIFeatures } from "@/components/skillorbit/AIFeatures";
import { DashboardPreview } from "@/components/skillorbit/DashboardPreview";
import { Footer } from "@/components/skillorbit/Footer";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SkillOrbit — Discover Your Potential. Build Your Future." },
      {
        name: "description",
        content:
          "Learn, practice and get hired on SkillOrbit: 700+ courses, AI mock interviews with ElevenLabs, hackathons, internships and jobs for students.",
      },
      { property: "og:title", content: "SkillOrbit — Discover Your Potential. Build Your Future." },
      {
        property: "og:description",
        content:
          "Learn, practice and get hired on SkillOrbit: 700+ courses, AI mock interviews, hackathons, internships and jobs for students.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <CourseCategories />
        <FeaturedCourses />
        <LearningJourney />
        <InternshipsHackathons />
        <JobsSection />
        <AIFeatures />
        <DashboardPreview />
      </main>
      <Footer />
    </div>
  );
}
