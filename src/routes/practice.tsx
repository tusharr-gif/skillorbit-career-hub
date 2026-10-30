import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { LearnAndPracticeHub } from "@/components/skillorbit/LearnAndPracticeHub";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/practice")({
  head: () => ({
    meta: [
      { title: "L&P (Learn & Practice) — SkillOrbit" },
      { name: "description", content: "Merged Learn & Practice hub for coding sprints and courses." },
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
