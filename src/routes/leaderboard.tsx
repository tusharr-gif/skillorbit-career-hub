import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { LeaderboardSection } from "@/components/skillorbit/LeaderboardSection";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/leaderboard")({
  head: () => ({
    meta: [
      { title: "Student Leaderboard & Rankings — SkillOrbit" },
      { name: "description", content: "College and national student rankings based on verified learning." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <LeaderboardSection />
      </main>
      <Footer />
    </div>
  ),
});
