import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { SectionPage } from "@/components/skillorbit/SectionPage";

export const Route = createFileRoute("/opportunities")({
  head: () => ({
    meta: [
      { title: "Opportunities — SkillOrbit" },
      {
        name: "description",
        content: "All opportunities in one place: internships, hackathons, jobs and more.",
      },
      { property: "og:title", content: "Opportunities — SkillOrbit" },
      {
        property: "og:description",
        content: "All opportunities in one place: internships, hackathons, jobs and more.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => (
    <SectionPage
      icon={Sparkles}
      title="The full opportunities hub"
      description="Internships, hackathons, jobs, scholarships and campus programs — one unified hub is being built."
      ctaLabel="Get notified"
    />
  ),
});
