import { createFileRoute } from "@tanstack/react-router";
import { GraduationCap } from "lucide-react";
import { SectionPage } from "@/components/skillorbit/SectionPage";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — SkillOrbit" },
      { name: "description", content: "Browse 700+ career-focused courses on SkillOrbit." },
      { property: "og:title", content: "Courses — SkillOrbit" },
      {
        property: "og:description",
        content: "Browse 700+ career-focused courses on SkillOrbit.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => (
    <SectionPage
      icon={GraduationCap}
      title="700+ courses, coming right up"
      description="The full course catalog is being assembled — structured paths across programming, data, design, business, marketing and cloud."
      ctaLabel="Get notified"
    />
  ),
});
