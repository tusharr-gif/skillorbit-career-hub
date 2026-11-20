import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { SimpleAppFlow } from "@/components/skillorbit/SimpleAppFlow";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Step 4: Student Progress Card & Verification — SkillOrbit" },
      { name: "description", content: "Official verified student progress card and performance report." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main>
        <SimpleAppFlow initialStep={4} />
      </main>
      <Footer />
    </div>
  ),
});
