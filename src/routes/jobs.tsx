import { createFileRoute } from "@tanstack/react-router";
import { Building2 } from "lucide-react";
import { SectionPage } from "@/components/skillorbit/SectionPage";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Jobs — SkillOrbit" },
      {
        name: "description",
        content: "Fresh-graduate friendly jobs from SkillOrbit hiring partners.",
      },
      { property: "og:title", content: "Jobs — SkillOrbit" },
      {
        property: "og:description",
        content: "Fresh-graduate friendly jobs from SkillOrbit hiring partners.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => (
    <SectionPage
      icon={Building2}
      title="Job board opening soon"
      description "Fresher-friendly roles from 1,200+ hiring partners, matched to your verified skills."
      ctaLabel="Get notified"
    />
  ),
});
