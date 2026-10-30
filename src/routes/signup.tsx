import { createFileRoute, Link } from "@tanstack/react-router";
import { Orbit } from "lucide-react";
import { Navbar } from "@/components/skillorbit/Navbar";
import { Footer } from "@/components/skillorbit/Footer";
import { AuthCard } from "@/routes/login";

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

export { Link };
