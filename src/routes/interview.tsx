import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { SimpleAppFlow } from "@/components/skillorbit/SimpleAppFlow";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/interview")({
  head: () => ({
    meta: [
      { title: "Step 3: AI Voice Mock Interview Studio — SkillOrbit" },
      { name: "description", content: "Conversational AI technical interview with ElevenLabs voice." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main>
        <SimpleAppFlow initialStep={3} />
      </main>
      <Footer />
    </div>
  ),
});
