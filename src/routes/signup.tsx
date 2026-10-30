import { createFileRoute } from "@tanstack/react-router";
import { AuthCard } from "@/components/skillorbit/AuthCard";

export const Route = createFileRoute("/signup")({
  head: () => ({
    meta: [
      { title: "Sign up — SkillOrbit" },
      {
        name: "description",
        content: "Create a free SkillOrbit account and start building your career.",
      },
      { property: "og:title", content: "Sign up — SkillOrbit" },
      {
        property: "og:description",
        content: "Create a free SkillOrbit account and start building your career.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => <AuthCard mode="signup" />,
});
