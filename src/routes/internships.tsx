import { createFileRoute } from "@tanstack/react-router";
import { Briefcase } from "lucide-react";
import { SectionPage } from "@/components/skillorbit/SectionPage";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Internships — SkillOrbit" },
      {
        name: "description",
        content: "Verified student internships from SkillOrbit hiring partners.",
      },
      { property: "og:title", content: "Internships — SkillOrbit" },
      {
        property: "og:description",
        content: "Verified student internships from SkillOrbit hiring partners.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => (
    <SectionPage
      icon={Briefcase}
      title="Internship board loading"
      description="Thousands of verified internships from hiring partners — with one-click applications — are being finalized."
      ctaLabel="Get notified"
    />
  ),
});
