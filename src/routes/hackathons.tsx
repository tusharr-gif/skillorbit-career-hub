import { createFileRoute } from "@tanstack/react-router";
import { Trophy } from "lucide-react";
import { SectionPage } from "@/components/skillorbit/SectionPage";

export const Route = createFileRoute("/hackathons")({
  head: () => ({
    meta: [
      { title: "Hackathons — SkillOrbit" },
      {
        name: "description",
        content: "Live hackathons, team registration and prize pools on SkillOrbit.",
      },
      { property: "og:title", content: "Hackathons — SkillOrbit" },
      {
        property: "og:description",
        content: "Live hackathons, team registration and prize pools on SkillOrbit.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => (
    <SectionPage
      icon={Trophy}
      title="Hackathon calendar incoming"
      description="National-level hackathons with big prize pools, team matching and live leaderboards are being scheduled."
      ctaLabel="Get notified"
    />
  ),
});
