import { createFileRoute } from "@tanstack/react-router";
import { AuthCard } from "@/components/skillorbit/AuthCard";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Log in — SkillOrbit" },
      { name: "description", content: "Log in to your SkillOrbit account." },
      { property: "og:title", content: "Log in — SkillOrbit" },
      { property: "og:description", content: "Log in to your SkillOrbit account." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: () => <AuthCard mode="login" />,
});
