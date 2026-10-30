import { createFileRoute } from "@tanstack/react-router";
import { FlaskConical } from "lucide-react";
import { SectionPage } from "@/components/skillorbit/SectionPage";

export const Route = createFileRoute("/practice")({
  head: () => ({
    meta: [
      { title: "Practice — SkillOrbit" },
      {
        name: "description",
        content: "Hands-on labs, coding challenges and adaptive quizzes on SkillOrbit.",
      },
      { property: "og:title", content: "Practice — SkillOrbit" },
      {
        property: "og:description",
        content: "Hands-on labs, coding challenges and adaptive quizzes on SkillOrbit.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => (
    <SectionPage
      icon={FlaskConical}
      title="Practice arena on the way"
      description="Auto-graded labs, company-style problem sets and adaptive mock tests — the practice arena opens soon."
      ctaLabel="Get notified"
    />
  ),
});
