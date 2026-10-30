import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { UnstopOpportunitiesHub } from "@/components/skillorbit/UnstopOpportunitiesHub";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/hackathons")({
  head: () => ({
    meta: [
      { title: "Hackathons & Innovation Challenges — Unstop Competitions" },
      { name: "description", content: "Compete in corporate hackathons, team coding competitions, and case sprints." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <UnstopOpportunitiesHub
          initialKind="hackathon"
          pageTitle="Live Hackathons & Competitions"
          pageSubtitle="Form your team, build innovative projects, and win from cash prize pools"
        />
      </main>
      <Footer />
    </div>
  ),
});
