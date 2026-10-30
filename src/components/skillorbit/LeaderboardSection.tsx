import { useState } from "react";
import { Trophy, Flame, Award, Star, Search, Sparkles, Medal } from "lucide-react";
import { cn } from "@/lib/utils";

const LEADERBOARD_DATA = [
  { rank: 1, name: "Aarav Deshmukh", college: "IIT Bombay", points: 2450, streak: 42, badges: 28, avatar: "AD" },
  { rank: 2, name: "Sneha Kulkarni", college: "COEP Pune", points: 2310, streak: 38, badges: 26, avatar: "SK" },
  { rank: 3, name: "Tanmay Patil", college: "PICT Pune", points: 2190, streak: 35, badges: 24, avatar: "TP" },
  { rank: 4, name: "Ananya Iyer", college: "BITS Pilani", points: 1980, streak: 29, badges: 22, avatar: "AI" },
  { rank: 5, name: "Vikram Singhania", college: "VJTI Mumbai", points: 1850, streak: 24, badges: 19, avatar: "VS" },
  { rank: 6, name: "Riya Verma", college: "NIT Surathkal", points: 1720, streak: 21, badges: 16, avatar: "RV" },
  { rank: 7, name: "You (Current User)", college: "PICT Pune · SY CS", points: 1650, streak: 18, badges: 14, avatar: "ST", isCurrentUser: true },
  { rank: 8, name: "Devansh Joshi", college: "VIT Vellore", points: 1540, streak: 15, badges: 13, avatar: "DJ" },
  { rank: 9, name: "Kavya Menon", college: "IIIT Hyderabad", points: 1490, streak: 14, badges: 12, avatar: "KM" },
  { rank: 10, name: "Harsh Vardhan", college: "DTU Delhi", points: 1420, streak: 12, badges: 10, avatar: "HV" },
];

export function LeaderboardSection() {
  const [filter, setFilter] = useState<"college" | "national">("college");
  const [search, setSearch] = useState("");

  const filtered = LEADERBOARD_DATA.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.college.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="rounded-3xl border border-border bg-white p-6 sm:p-8 shadow-xl shadow-navy/5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-border/80 pb-6">
        <div>
          <span className="rounded-full bg-violet/10 px-3 py-1 text-xs font-black text-violet uppercase">
            Competency Rankings
          </span>
          <h2 className="font-display mt-2 text-2xl font-black text-navy sm:text-3xl">
            Student Skill Leaderboard
          </h2>
          <p className="text-xs text-navy-soft">
            Points earned through verified course milestones, quiz scores, and AI mock interviews
          </p>
        </div>

        {/* Filter Toggle */}
        <div className="inline-flex rounded-xl border border-border bg-slate-50 p-1">
          <button
            type="button"
            onClick={() => setFilter("college")}
            className={cn(
              "rounded-lg px-4 py-2 text-xs font-bold transition-all",
              filter === "college"
                ? "bg-white text-navy shadow-sm"
                : "text-navy-soft hover:text-navy",
            )}
          >
            My College / Batch
          </button>
          <button
            type="button"
            onClick={() => setFilter("national")}
            className={cn(
              "rounded-lg px-4 py-2 text-xs font-bold transition-all",
              filter === "national"
                ? "bg-white text-navy shadow-sm"
                : "text-navy-soft hover:text-navy",
            )}
          >
            All-India Rankings
          </button>
        </div>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Silver Rank 2 */}
        <div className="order-2 sm:order-1 rounded-2xl border border-slate-200 bg-gradient-to-t from-slate-50 to-white p-5 text-center shadow-sm">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-black text-xs">
            2nd
          </span>
          <div className="mt-3 flex justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-white font-bold text-sm">
              {LEADERBOARD_DATA[1]!.avatar}
            </span>
          </div>
          <p className="font-display mt-2 font-bold text-navy text-sm">{LEADERBOARD_DATA[1]!.name}</p>
          <p className="text-[11px] text-navy-soft">{LEADERBOARD_DATA[1]!.college}</p>
          <p className="font-display mt-2 font-black text-royal text-base">{LEADERBOARD_DATA[1]!.points} pts</p>
        </div>

        {/* Gold Rank 1 */}
        <div className="order-1 sm:order-2 rounded-2xl border-2 border-amber-300 bg-gradient-to-t from-amber-50 to-white p-6 text-center shadow-md scale-105">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-amber-950 font-black text-sm shadow">
            👑 1st
          </span>
          <div className="mt-3 flex justify-center">
            <span className="bg-gradient-brand flex h-14 w-14 items-center justify-center rounded-2xl text-white font-black text-base shadow-lg">
              {LEADERBOARD_DATA[0]!.avatar}
            </span>
          </div>
          <p className="font-display mt-2 font-black text-navy text-base">{LEADERBOARD_DATA[0]!.name}</p>
          <p className="text-[11px] text-navy-soft font-bold">{LEADERBOARD_DATA[0]!.college}</p>
          <p className="font-display mt-2 font-black text-amber-600 text-xl">{LEADERBOARD_DATA[0]!.points} pts</p>
        </div>

        {/* Bronze Rank 3 */}
        <div className="order-3 rounded-2xl border border-amber-200 bg-gradient-to-t from-orange-50/40 to-white p-5 text-center shadow-sm">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-amber-600/20 text-amber-900 font-black text-xs">
            3rd
          </span>
          <div className="mt-3 flex justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-800 text-white font-bold text-sm">
              {LEADERBOARD_DATA[2]!.avatar}
            </span>
          </div>
          <p className="font-display mt-2 font-bold text-navy text-sm">{LEADERBOARD_DATA[2]!.name}</p>
          <p className="text-[11px] text-navy-soft">{LEADERBOARD_DATA[2]!.college}</p>
          <p className="font-display mt-2 font-black text-royal text-base">{LEADERBOARD_DATA[2]!.points} pts</p>
        </div>
      </div>

      {/* Search Filter */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search learner or college..."
            className="w-full rounded-xl border border-border bg-slate-50 py-2 pl-9 pr-4 text-xs font-medium text-navy placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-royal/20"
          />
        </div>
        <span className="text-xs text-navy-soft font-bold">Showing Top 10</span>
      </div>

      {/* Leaderboard Table */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-slate-50 text-navy-soft">
            <tr>
              <th className="py-3 px-4 font-bold">Rank</th>
              <th className="py-3 px-4 font-bold">Student Name</th>
              <th className="py-3 px-4 font-bold">College / Department</th>
              <th className="py-3 px-4 font-bold">Streak</th>
              <th className="py-3 px-4 font-bold">Skill Badges</th>
              <th className="py-3 px-4 font-bold text-right">Points (XP)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {filtered.map((item) => (
              <tr
                key={item.rank}
                className={cn(
                  "transition-colors",
                  item.isCurrentUser
                    ? "bg-royal/10 font-bold hover:bg-royal/15"
                    : "hover:bg-slate-50",
                )}
              >
                <td className="py-3.5 px-4">
                  <span
                    className={cn(
                      "inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-black",
                      item.rank === 1
                        ? "bg-amber-400 text-amber-950"
                        : item.rank === 2
                          ? "bg-slate-300 text-slate-800"
                          : item.rank === 3
                            ? "bg-amber-600/30 text-amber-900"
                            : "text-navy-soft",
                    )}
                  >
                    #{item.rank}
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2.5">
                    <span className="bg-slate-800 flex h-7 w-7 items-center justify-center rounded-lg text-white font-bold text-[10px]">
                      {item.avatar}
                    </span>
                    <span className="text-navy">{item.name}</span>
                  </div>
                </td>
                <td className="py-3.5 px-4 text-navy-soft">{item.college}</td>
                <td className="py-3.5 px-4">
                  <span className="flex items-center gap-1 font-bold text-orange-600">
                    <Flame className="h-3.5 w-3.5 fill-orange-500" />
                    {item.streak}d
                  </span>
                </td>
                <td className="py-3.5 px-4">
                  <span className="flex items-center gap-1 text-royal font-bold">
                    <Award className="h-3.5 w-3.5" />
                    {item.badges}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right font-display font-black text-navy text-sm">
                  {item.points} XP
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
