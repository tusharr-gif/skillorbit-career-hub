import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { UnstopOpportunitiesHub } from "@/components/skillorbit/UnstopOpportunitiesHub";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/internships")({
  head: () => ({
    meta: [
      { title: "Student Internships — Unstop Style Career Hub" },
      { name: "description", content: "Paid verified internships with 1-click applications." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <UnstopOpportunitiesHub
          initialKind="internship"
          pageTitle="Verified Student Internships"
          pageSubtitle="Explore remote, hybrid, and campus summer internships with guaranteed stipends"
        />
      </main>
      <Footer />
    </div>
  ),
});
