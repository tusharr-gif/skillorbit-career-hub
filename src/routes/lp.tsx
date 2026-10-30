import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { LearnAndPracticeHub } from "@/components/skillorbit/LearnAndPracticeHub";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/lp")({
  head: () => ({
    meta: [
      { title: "L&P — Learn & Practice Hub | SkillOrbit" },
      {
        name: "description",
        content:
          "Merged Learn & Practice hub: Explore 700+ career-focused courses and build coding proficiency with the 100-Day Coding Sprint and in-browser IDE.",
      },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <LearnAndPracticeHub />
      </main>
      <Footer />
    </div>
  ),
});
