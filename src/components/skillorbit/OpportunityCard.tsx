import { useState } from "react";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  MapPin,
  Users,
  Trophy,
  Briefcase,
  Sparkles,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface OpportunityItem {
  id: string;
  kind: "internship" | "hackathon" | "job";
  title: string;
  organization: string;
  logoText: string;
  logoTint: string;
  pills: string[];
  metaHighlight: string; // e.g. "₹35,000/mo" or "₹5,00,000 Prize"
  mode: string;
  location: string;
  deadline: string;
  registeredCount: string;
  daysLeft: number;
  eligibility: string;
}

interface OpportunityCardProps {
  item: OpportunityItem;
  onApplyOrRegister: (item: OpportunityItem) => void;
  isApplied?: boolean;
  isBookmarked?: boolean;
  onToggleBookmark?: (id: string) => void;
}

export function OpportunityCard({
  item,
  onApplyOrRegister,
  isApplied = false,
  isBookmarked = false,
  onToggleBookmark,
}: OpportunityCardProps) {
  const [saved, setSaved] = useState(isBookmarked);

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSaved(!saved);
    if (onToggleBookmark) {
      onToggleBookmark(item.id);
    }
  };

  return (
    <article className="card-lift group relative flex flex-col justify-between rounded-3xl border border-border bg-white p-5 shadow-sm transition-all hover:border-royal/40 hover:shadow-md">
      {/* Top Header: Logo + Verified + Bookmark */}
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              className={cn(
                "font-display flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-black shadow-sm",
                item.logoTint,
              )}
            >
              {item.logoText}
            </span>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-navy">{item.organization}</span>
                <span className="flex h-3.5 w-3.5 items-center justify-center rounded-full bg-royal text-white text-[8px]">
                  ✓
                </span>
              </div>
              <h3 className="font-display mt-0.5 text-sm font-bold text-navy leading-snug group-hover:text-royal transition-colors">
                {item.title}
              </h3>
            </div>
          </div>

          {/* Bookmark Button */}
          <button
            type="button"
            onClick={handleBookmark}
            title={saved ? "Saved to Bookmarks" : "Save opportunity"}
            className={cn(
              "rounded-xl p-2 transition-colors",
              saved
                ? "bg-amber-100 text-amber-700"
                : "text-slate-400 hover:bg-slate-100 hover:text-navy",
            )}
          >
            <Bookmark className={cn("h-4 w-4", saved && "fill-amber-500 text-amber-600")} />
          </button>
        </div>

        {/* Highlight Banner / Stipend / Prize */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="rounded-lg bg-sky-soft px-2.5 py-1 text-xs font-black text-royal">
            {item.metaHighlight}
          </span>
          <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-navy-soft">
            {item.location} ({item.mode})
          </span>
          <span className="rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-navy-soft">
            {item.eligibility}
          </span>
        </div>

        {/* Skill / Theme tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.pills.map((pill) => (
            <span
              key={pill}
              className="rounded-md border border-border/80 bg-slate-50/70 px-2 py-0.5 text-[10px] font-semibold text-navy-soft"
            >
              {pill}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Info & Action */}
      <div className="mt-5 border-t border-border/80 pt-3">
        <div className="flex items-center justify-between text-[11px] font-semibold text-navy-soft mb-3">
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3 text-slate-400" />
            {item.registeredCount}
          </span>
          <span
            className={cn(
              "flex items-center gap-1 font-bold",
              item.daysLeft <= 3 ? "text-rose-600" : "text-amber-700",
            )}
          >
            <Clock className="h-3 w-3" />
            {item.daysLeft} days left
          </span>
        </div>

        {isApplied ? (
          <button
            type="button"
            disabled
            className="w-full rounded-xl bg-emerald-50 border border-emerald-300 py-2.5 text-xs font-bold text-emerald-800 flex items-center justify-center gap-1.5"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {item.kind === "hackathon" ? "Registered (Slot Confirmed)" : "Applied ✓ (Under Review)"}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onApplyOrRegister(item)}
            className="bg-navy hover:bg-royal w-full rounded-xl py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-1.5"
          >
            {item.kind === "hackathon" ? "Register Team / Solo" : "1-Click Apply Now"}
          </button>
        )}
      </div>
    </article>
  );
}
