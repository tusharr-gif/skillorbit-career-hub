import { useState } from "react";
import {
  CheckCircle2,
  Users,
  Trophy,
  Calendar,
  X,
  Plus,
  Trash2,
  Sparkles,
  Rocket,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
  hackathon: {
    id: string;
    name: string;
    theme: string;
    prize: string;
    teamSize: string;
    deadline: string;
  } | null;
  onRegisteredSuccess: (hackId: string, teamName: string) => void;
}

export function RegistrationModal({
  isOpen,
  onClose,
  hackathon,
  onRegisteredSuccess,
}: RegistrationModalProps) {
  const [mode, setMode] = useState<"team" | "solo">("team");
  const [teamName, setTeamName] = useState("ByteCrafters");
  const [track, setTrack] = useState("AI & Machine Learning");
  const [teammateEmail, setTeammateEmail] = useState("");
  const [teammates, setTeammates] = useState<string[]>([
    "aarav.deshmukh@pict.edu (COEP)",
    "sneha.kulkarni@pict.edu (PICT)",
  ]);
  const [submitting, setSubmitting] = useState(false);
  const [registered, setRegistered] = useState(false);

  if (!isOpen || !hackathon) return null;

  const handleAddTeammate = () => {
    if (teammateEmail.trim() && teammates.length < 3) {
      setTeammates([...teammates, teammateEmail.trim()]);
      setTeammateEmail("");
    }
  };

  const handleRemoveTeammate = (index: number) => {
    setTeammates(teammates.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setRegistered(true);
      onRegisteredSuccess(hackathon.id, mode === "team" ? teamName : "Solo (You)");
    }, 800);
  };

  const handleClose = () => {
    setRegistered(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl rounded-3xl border border-border bg-white shadow-2xl overflow-hidden animate-fade-up">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border bg-slate-900 px-6 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="bg-gradient-brand flex h-9 w-9 items-center justify-center rounded-xl text-white font-black text-xs">
              <Trophy className="h-5 w-5" />
            </span>
            <div>
              <h3 className="font-display font-black text-sm">Unstop Hackathon Registration</h3>
              <p className="text-[10px] text-slate-400">
                National Student Competition & Innovation Challenge
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!registered ? (
          <form onSubmit={handleSubmit} className="p-6 max-h-[80vh] overflow-y-auto">
            {/* Hackathon Preview */}
            <div className="rounded-2xl border border-border bg-slate-50 p-4">
              <span className="rounded-full bg-violet/10 px-2.5 py-0.5 text-[10px] font-black text-violet">
                {hackathon.theme}
              </span>
              <h4 className="font-display mt-1 text-lg font-black text-navy">{hackathon.name}</h4>
              <div className="mt-2 flex flex-wrap gap-2 text-[11px] font-semibold text-navy-soft">
                <span className="text-amber-600 font-bold">Prize Pool: {hackathon.prize}</span>
                <span>·</span>
                <span>Team: {hackathon.teamSize}</span>
                <span>·</span>
                <span>Registration Closes: {hackathon.deadline}</span>
              </div>
            </div>

            {/* Registration Mode: Solo vs Team */}
            <div className="mt-6">
              <label className="text-xs font-bold text-navy block uppercase tracking-wider">
                Participation Format
              </label>
              <div className="mt-2 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setMode("team")}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-xl p-3 text-xs font-bold transition-all border",
                    mode === "team"
                      ? "border-royal bg-royal/10 text-royal shadow-sm"
                      : "border-border bg-slate-50 text-navy-soft",
                  )}
                >
                  <Users className="h-4 w-4" />
                  Team Participation
                </button>
                <button
                  type="button"
                  onClick={() => setMode("solo")}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-xl p-3 text-xs font-bold transition-all border",
                    mode === "solo"
                      ? "border-royal bg-royal/10 text-royal shadow-sm"
                      : "border-border bg-slate-50 text-navy-soft",
                  )}
                >
                  <Rocket className="h-4 w-4" />
                  Individual (Solo)
                </button>
              </div>
            </div>

            {/* Team details if Team mode */}
            {mode === "team" && (
              <div className="mt-6 space-y-4 border-t border-border pt-4">
                <div>
                  <label className="text-xs font-bold text-navy block">Team Name</label>
                  <input
                    type="text"
                    required
                    value={teamName}
                    onChange={(e) => setTeamName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-border bg-slate-50 px-3 py-2 text-xs font-bold text-navy focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/20"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-navy block">
                    Team Leader (Auto-Assigned)
                  </label>
                  <div className="mt-1 flex items-center justify-between rounded-xl bg-slate-50 p-3 border border-border text-xs">
                    <div>
                      <p className="font-bold text-navy">Student Lead (You)</p>
                      <p className="text-[10px] text-navy-soft">
                        PICT Pune · student@pict.edu
                      </p>
                    </div>
                    <span className="rounded-md bg-royal/10 px-2 py-0.5 text-[10px] font-bold text-royal">
                      Leader
                    </span>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-navy block">
                    Add Teammates (Max 3 additional)
                  </label>
                  <div className="mt-1 flex gap-2">
                    <input
                      type="text"
                      placeholder="Teammate college email..."
                      value={teammateEmail}
                      onChange={(e) => setTeammateEmail(e.target.value)}
                      className="flex-1 rounded-xl border border-border bg-slate-50 px-3 py-2 text-xs text-navy focus:bg-white focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={handleAddTeammate}
                      className="bg-navy hover:bg-royal text-white rounded-xl px-3 py-2 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Plus className="h-3.5 w-3.5" /> Add
                    </button>
                  </div>

                  {/* Teammates list */}
                  <div className="mt-3 space-y-2">
                    {teammates.map((tm, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between rounded-xl bg-slate-50 p-2.5 border border-border text-xs"
                      >
                        <span className="text-navy font-semibold">{tm}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveTeammate(idx)}
                          className="text-slate-400 hover:text-rose-600 p-1"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Problem Track */}
            <div className="mt-4">
              <label className="text-xs font-bold text-navy block">Select Hackathon Track</label>
              <select
                value={track}
                onChange={(e) => setTrack(e.target.value)}
                className="mt-1 w-full rounded-xl border border-border bg-slate-50 px-3 py-2 text-xs font-semibold text-navy focus:bg-white focus:outline-none"
              >
                <option>AI & Machine Learning Innovation</option>
                <option>Fintech & Autonomous Payments</option>
                <option>HealthTech & Accessibility</option>
                <option>Open Innovation & Sustainable Tech</option>
              </select>
            </div>

            {/* Submit */}
            <div className="mt-8 flex items-center justify-between border-t border-border pt-4">
              <span className="text-[11px] text-emerald-600 font-bold">
                ✓ Free Registration for Verified Students
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="rounded-xl border border-border px-4 py-2 text-xs font-bold text-navy"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-gradient-brand inline-flex items-center gap-1.5 rounded-xl px-5 py-2 text-xs font-bold text-white shadow-md hover:scale-105 active:scale-95 transition-all"
                >
                  {submitting ? "Registering..." : "Confirm Team Registration"}
                </button>
              </div>
            </div>
          </form>
        ) : (
          <div className="p-8 text-center animate-fade-in">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-600 shadow-md">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h4 className="font-display mt-4 text-2xl font-black text-navy">
              Team Registered Successfully! 🚀
            </h4>
            <p className="mt-1 text-xs text-navy-soft max-w-sm mx-auto">
              Your team <strong>{mode === "team" ? teamName : "Solo"}</strong> is registered for{" "}
              <strong>{hackathon.name}</strong>.
            </p>

            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 text-left max-w-sm mx-auto text-xs space-y-1">
              <p>
                <strong>Team ID:</strong>{" "}
                <span className="font-mono text-royal">
                  UNSTOP-TEAM-{Math.floor(1000 + Math.random() * 9000)}
                </span>
              </p>
              <p>
                <strong>Round 1 Submission Deadline:</strong> {hackathon.deadline}
              </p>
              <p>
                <strong>Status:</strong>{" "}
                <span className="text-emerald-700 font-bold">Slot Confirmed</span>
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="mt-8 bg-navy hover:bg-royal text-white font-bold text-xs rounded-xl px-6 py-2.5"
            >
              Done · View in My Schedule
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
