import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/skillorbit/Navbar";
import { AIInterviewStudio } from "@/components/skillorbit/AIInterviewStudio";
import { Footer } from "@/components/skillorbit/Footer";

export const Route = createFileRoute("/interview")({
  head: () => ({
    meta: [
      { title: "AI Voice Mock Interview Studio — SkillOrbit" },
      { name: "description", content: "Conversational AI technical interview with ElevenLabs voice." },
    ],
  }),
  component: () => (
    <div className="min-h-screen bg-slate-50/50">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <AIInterviewStudio />
      </main>
      <Footer />
    </div>
  ),
});
