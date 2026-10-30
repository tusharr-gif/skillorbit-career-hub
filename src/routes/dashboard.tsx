import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { StudentDashboard } from "@/components/skillorbit/StudentDashboard";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Student Dashboard — SkillOrbit" },
      { name: "description", content: "Student Career Hub Dashboard." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main>
        <StudentDashboard />
      </main>
      <Footer />
    </div>
  ),
});
