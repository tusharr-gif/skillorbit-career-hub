import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { UnstopOpportunitiesHub } from "@/components/skillorbit/UnstopOpportunitiesHub";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/jobs")({
  head: () => ({
    meta: [
      { title: "Campus Jobs & Entry-Level Roles — Unstop Careers" },
      { name: "description", content: "Fresher software engineer and corporate career openings." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <UnstopOpportunitiesHub
          initialKind="job"
          pageTitle="Entry-Level Campus Jobs & Careers"
          pageSubtitle="Full-time software engineering and product analyst roles from verified employers"
        />
      </main>
      <Footer />
    </div>
  ),
});
