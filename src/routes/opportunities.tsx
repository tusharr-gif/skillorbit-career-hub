import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { UnstopOpportunitiesHub } from "@/components/skillorbit/UnstopOpportunitiesHub";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/opportunities")({
  head: () => ({
    meta: [
      { title: "All Opportunities — Unstop Style Talent Portal" },
      { name: "description", content: "Explore all hackathons, internships, jobs, and coding contests." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <UnstopOpportunitiesHub
          initialKind="all"
          pageTitle="Explore All Opportunities & Challenges"
          pageSubtitle="One-stop hub for corporate hiring challenges, student internships, and national hackathons"
        />
      </main>
      <Footer />
    </div>
  ),
});
