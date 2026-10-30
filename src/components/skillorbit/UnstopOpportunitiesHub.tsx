import { useState } from "react";
import {
  Search,
  Filter,
  Bookmark,
  Briefcase,
  Trophy,
  GraduationCap,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { OpportunityCard, type OpportunityItem } from "./OpportunityCard";
import { ApplicationModal } from "./ApplicationModal";
import { RegistrationModal } from "./RegistrationModal";
import { cn } from "@/lib/utils";

const ALL_OPPORTUNITIES: OpportunityItem[] = [
  {
    id: "opp-1",
    kind: "internship",
    title: "Software Engineer Intern (Frontend & React 19)",
    organization: "Zenpay Technologies",
    logoText: "ZP",
    logoTint: "bg-royal/10 text-royal",
    pills: ["React 19", "TypeScript", "Tailwind CSS"],
    metaHighlight: "₹35,000 / month",
    mode: "Hybrid",
    location: "Bengaluru",
    deadline: "14 Nov 2026",
    registeredCount: "1,240 Applied",
    daysLeft: 4,
    eligibility: "Engineering (All Years)",
  },
  {
    id: "opp-2",
    kind: "hackathon",
    title: "OrbitAI National Hackathon 2026",
    organization: "SkillOrbit & AWS Community",
    logoText: "OA",
    logoTint: "bg-violet/10 text-violet",
    pills: ["GenAI", "LLMs", "Autonomous Agents"],
    metaHighlight: "₹5,00,000 Prize Pool",
    mode: "Online + Finale",
    location: "National",
    deadline: "12 Nov 2026",
    registeredCount: "12,480 Registered",
    daysLeft: 12,
    eligibility: "College Students (1–4 per team)",
  },
  {
    id: "opp-3",
    kind: "internship",
    title: "Data Analyst & Business Intelligence Intern",
    organization: "Northwind Analytics",
    logoText: "NA",
    logoTint: "bg-royal/10 text-royal",
    pills: ["Python", "SQL", "PowerBI"],
    metaHighlight: "₹25,000 / month",
    mode: "Remote",
    location: "Work from Home",
    deadline: "18 Nov 2026",
    registeredCount: "980 Applied",
    daysLeft: 8,
    eligibility: "B.Tech / BCA / MCA",
  },
  {
    id: "opp-4",
    kind: "hackathon",
    title: "GreenTech Sustainability Challenge",
    organization: "Veritas Innovations",
    logoText: "GT",
    logoTint: "bg-emerald-100 text-emerald-800",
    pills: ["IoT", "Clean Energy", "Embedded C++"],
    metaHighlight: "₹3,00,000 Prize Pool",
    mode: "Online",
    location: "Virtual",
    deadline: "20 Nov 2026",
    registeredCount: "6,840 Registered",
    daysLeft: 19,
    eligibility: "Open to All Undergraduate Students",
  },
  {
    id: "opp-5",
    kind: "job",
    title: "Junior Backend Software Engineer (Campus 2026)",
    organization: "Nimbus Systems",
    logoText: "NS",
    logoTint: "bg-slate-900 text-white",
    pills: ["Go", "Distributed Systems", "Docker"],
    metaHighlight: "₹12–16 LPA CTC",
    mode: "On-site",
    location: "Pune / Bengaluru",
    deadline: "10 Nov 2026",
    registeredCount: "2,190 Applied",
    daysLeft: 2,
    eligibility: "Final & Pre-Final Year B.Tech",
  },
  {
    id: "opp-6",
    kind: "internship",
    title: "Cloud & DevOps Infrastructure Intern",
    organization: "StratoCloud Labs",
    logoText: "SC",
    logoTint: "bg-violet/10 text-violet",
    pills: ["Kubernetes", "Terraform", "CI/CD"],
    metaHighlight: "₹28,000 / month",
    mode: "Hybrid",
    location: "Pune",
    deadline: "15 Nov 2026",
    registeredCount: "740 Applied",
    daysLeft: 5,
    eligibility: "Computer & IT Engineering",
  },
  {
    id: "opp-7",
    kind: "hackathon",
    title: "FinServe National Code Sprint",
    organization: "Tata Digital & NPCI",
    logoText: "FS",
    logoTint: "bg-blue-100 text-blue-900",
    pills: ["UPI APIs", "Fraud Detection", "High-TPS"],
    metaHighlight: "₹4,50,000 Prize Pool",
    mode: "Online",
    location: "Virtual",
    deadline: "25 Nov 2026",
    registeredCount: "8,920 Registered",
    daysLeft: 24,
    eligibility: "Tech & Management Students",
  },
  {
    id: "opp-8",
    kind: "job",
    title: "Associate AI Product Engineer",
    organization: "Lumen Studio",
    logoText: "LS",
    logoTint: "bg-purple-100 text-purple-900",
    pills: ["Next.js", "FastAPI", "Vector DBs"],
    metaHighlight: "₹10–14 LPA CTC",
    mode: "Remote",
    location: "Work from Home",
    deadline: "16 Nov 2026",
    registeredCount: "1,450 Applied",
    daysLeft: 6,
    eligibility: "Early Graduate / 2026 Batch",
  },
];

interface UnstopOpportunitiesHubProps {
  initialKind?: "all" | "internship" | "hackathon" | "job";
  pageTitle?: string;
  pageSubtitle?: string;
}

export function UnstopOpportunitiesHub({
  initialKind = "all",
  pageTitle = "Explore Opportunities & Competitions",
  pageSubtitle = "Verified student internships, corporate hackathons, and campus jobs with 1-click application",
}: UnstopOpportunitiesHubProps) {
  const [kindFilter, setKindFilter] = useState<"all" | "internship" | "hackathon" | "job">(
    initialKind,
  );
  const [search, setSearch] = useState("");
  const [modeFilter, setModeFilter] = useState<string>("all");
  const [savedOnly, setSavedOnly] = useState(false);

  // Applied & bookmarked tracker state
  const [appliedIds, setAppliedIds] = useState<Record<string, boolean>>({
    "opp-1": true, // Zenpay is shortlisted
  });
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>({
    "opp-2": true,
    "opp-5": true,
  });

  // Modal states
  const [activeApplyOpp, setActiveApplyOpp] = useState<OpportunityItem | null>(null);
  const [activeRegisterHack, setActiveRegisterHack] = useState<OpportunityItem | null>(null);

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleApplySuccess = (oppId: string) => {
    setAppliedIds((prev) => ({ ...prev, [oppId]: true }));
  };

  const handleRegisterSuccess = (hackId: string) => {
    setAppliedIds((prev) => ({ ...prev, [hackId]: true }));
  };

  const filteredOpportunities = ALL_OPPORTUNITIES.filter((opp) => {
    // Kind match
    if (kindFilter !== "all" && opp.kind !== kindFilter) return false;
    // Search match
    if (
      search &&
      !opp.title.toLowerCase().includes(search.toLowerCase()) &&
      !opp.organization.toLowerCase().includes(search.toLowerCase()) &&
      !opp.pills.some((p) => p.toLowerCase().includes(search.toLowerCase()))
    ) {
      return false;
    }
    // Mode match
    if (modeFilter !== "all" && !opp.mode.toLowerCase().includes(modeFilter.toLowerCase())) {
      return false;
    }
    // Saved only
    if (savedOnly && !bookmarkedIds[opp.id]) return false;

    return true;
  });

  const handleCardAction = (item: OpportunityItem) => {
    if (item.kind === "hackathon") {
      setActiveRegisterHack(item);
    } else {
      setActiveApplyOpp(item);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title & Stats Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/80 pb-6">
        <div>
          <span className="rounded-full bg-royal/10 px-3 py-1 text-xs font-black text-royal uppercase">
            Unstop Opportunity Board
          </span>
          <h2 className="font-display mt-2 text-2xl font-black text-navy sm:text-3xl">
            {pageTitle}
          </h2>
          <p className="text-xs text-navy-soft">{pageSubtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-border bg-white px-4 py-2 shadow-sm text-center">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Active Pool</span>
            <span className="font-display text-sm font-black text-royal">18,500+ Verified</span>
          </div>
          <div className="rounded-2xl border border-border bg-white px-4 py-2 shadow-sm text-center">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Hiring Partners</span>
            <span className="font-display text-sm font-black text-navy">1,200+ Corporate</span>
          </div>
        </div>
      </div>

      {/* Unstop-Style Multi-Level Filter Bar */}
      <div className="rounded-2xl border border-border bg-white p-4 shadow-sm space-y-4">
        {/* Top Filter Row: Search & Category Tabs */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by role, company (e.g. Zenpay, AWS), or skill..."
              className="w-full rounded-xl border border-border bg-slate-50 py-2.5 pl-10 pr-4 text-xs font-medium text-navy placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/20"
            />
          </div>

          {/* Opportunity Kind Filter Pills */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: "all", label: "All Opportunities" },
              { id: "internship", label: "Paid Internships" },
              { id: "hackathon", label: "Hackathons & Contests" },
              { id: "job", label: "Campus Jobs (Fresher)" },
            ].map((k) => (
              <button
                key={k.id}
                type="button"
                onClick={() => setKindFilter(k.id as any)}
                className={cn(
                  "rounded-xl px-3.5 py-2 text-xs font-bold transition-all",
                  kindFilter === k.id
                    ? "bg-navy text-white shadow-sm"
                    : "border border-border bg-slate-50 text-navy-soft hover:bg-slate-100 hover:text-navy",
                )}
              >
                {k.label}
              </button>
            ))}
          </div>
        </div>

        {/* Secondary Row: Work Mode & Saved Items Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-navy-soft">Mode:</span>
            {[
              { id: "all", label: "All" },
              { id: "remote", label: "Remote / WFH" },
              { id: "hybrid", label: "Hybrid" },
              { id: "on-site", label: "In-Office" },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setModeFilter(m.id)}
                className={cn(
                  "rounded-lg px-2.5 py-1 text-[11px] font-bold transition-colors",
                  modeFilter === m.id
                    ? "bg-royal/10 text-royal border border-royal/30 font-black"
                    : "text-navy-soft hover:text-navy bg-slate-50",
                )}
              >
                {m.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setSavedOnly(!savedOnly)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1 text-xs font-bold transition-all border",
              savedOnly
                ? "bg-amber-100 text-amber-900 border-amber-300"
                : "border-border text-navy-soft hover:bg-slate-50",
            )}
          >
            <Bookmark className={cn("h-3.5 w-3.5", savedOnly && "fill-amber-600 text-amber-600")} />
            Saved Opportunities Only
          </button>
        </div>
      </div>

      {/* Grid of Opportunities */}
      {filteredOpportunities.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredOpportunities.map((item) => (
            <OpportunityCard
              key={item.id}
              item={item}
              onApplyOrRegister={handleCardAction}
              isApplied={Boolean(appliedIds[item.id])}
              isBookmarked={Boolean(bookmarkedIds[item.id])}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-border bg-white p-12 text-center text-navy-soft">
          <p className="font-display font-bold text-base text-navy">No matching opportunities found</p>
          <p className="text-xs mt-1">Try relaxing your search query or filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setKindFilter("all");
              setModeFilter("all");
              setSavedOnly(false);
            }}
            className="mt-4 rounded-xl bg-navy text-white text-xs font-bold px-4 py-2"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Modals for 1-Click Application and Team Registration */}
      <ApplicationModal
        isOpen={Boolean(activeApplyOpp)}
        onClose={() => setActiveApplyOpp(null)}
        opportunity={
          activeApplyOpp
            ? {
                id: activeApplyOpp.id,
                title: activeApplyOpp.title,
                company: activeApplyOpp.organization,
                type: activeApplyOpp.kind,
                stipend: activeApplyOpp.metaHighlight,
                location: activeApplyOpp.location,
                mode: activeApplyOpp.mode,
              }
            : null
        }
        onAppliedSuccess={handleApplySuccess}
      />

      <RegistrationModal
        isOpen={Boolean(activeRegisterHack)}
        onClose={() => setActiveRegisterHack(null)}
        hackathon={
          activeRegisterHack
            ? {
                id: activeRegisterHack.id,
                name: activeRegisterHack.title,
                theme: activeRegisterHack.pills.join(", "),
                prize: activeRegisterHack.metaHighlight,
                teamSize: "1–4 Members",
                deadline: activeRegisterHack.deadline,
              }
            : null
        }
        onRegisteredSuccess={handleRegisterSuccess}
      />
    </div>
  );
}
