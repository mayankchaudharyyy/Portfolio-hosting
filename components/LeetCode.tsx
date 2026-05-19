/**
 * LeetCodeProfile.tsx
 * 
 * A beautiful, production-ready LeetCode profile card component.
 * 
 * USAGE:
 *   import LeetCodeProfile from './LeetCode';
 *   <LeetCodeProfile username="mayank_chaudharyy" />
 * 
 * DEPENDENCIES:
 *   npm install recharts
 *   (recharts is used for the submission calendar heatmap & bar chart)
 * 
 * NOTE ON CORS:
 *   The leetcode-stats-api.herokuapp.com endpoint is CORS-friendly for browser use.
 *   If you hit CORS issues, proxy via your own backend or use a CORS proxy.
 */

import React, { useEffect, useState, useCallback } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

// ─── Types ────────────────────────────────────────────────────────────────────

interface LeetCodeStats {
  status: string;
  totalSolved: number;
  totalQuestions: number;
  easySolved: number;
  totalEasy: number;
  mediumSolved: number;
  totalMedium: number;
  hardSolved: number;
  totalHard: number;
  acceptanceRate: number;
  ranking: number;
  contributionPoints: number;
  reputation: number;
  submissionCalendar: Record<string, number>;
}

interface LeetCodeProfileProps {
  username?: string;
  theme?: "dark" | "light";
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const formatNumber = (n: number): string =>
  n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);

function buildHeatmapWeeks(
  calendar: Record<string, number>
): { date: Date; count: number }[][] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(today.getDate() - 52 * 7 + 1);

  const weeks: { date: Date; count: number }[][] = [];
  let week: { date: Date; count: number }[] = [];
  const cur = new Date(start);

  while (cur <= today) {
    const ts = Math.floor(cur.getTime() / 1000).toString();
    week.push({ date: new Date(cur), count: calendar[ts] ?? 0 });
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
    cur.setDate(cur.getDate() + 1);
  }
  if (week.length) weeks.push(week);
  return weeks;
}

function heatColor(count: number, dark: boolean): string {
  if (count === 0) return dark ? "#1e2433" : "#ebedf0";
  if (count < 3) return "#0ea5e9";
  if (count < 6) return "#38bdf8";
  if (count < 10) return "#7dd3fc";
  return "#bae6fd";
}

// ─── Sub-components ───────────────────────────────────────────────────────────

interface DonutProps {
  solved: number;
  total: number;
  color: string;
  label: string;
  size?: number;
}

const DonutRing: React.FC<DonutProps> = ({
  solved,
  total,
  color,
  label,
  size = 56,
}) => {
  const r = (size - 8) / 2;
  const circ = 2 * Math.PI * r;
  const pct = total > 0 ? solved / total : 0;
  const dash = pct * circ;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1e2a3a" strokeWidth={6} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={6}
          strokeDasharray={`${dash} ${circ - dash}`}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dasharray 1s ease" }}
        />
        <text x={size / 2} y={size / 2 + 5} textAnchor="middle" fill={color} fontSize={12} fontWeight="bold">
          {solved}
        </text>
      </svg>
      <span style={{ fontSize: 11, color: "#94a3b8", letterSpacing: 1, textTransform: "uppercase" }}>
        {label}
      </span>
      <span style={{ fontSize: 10, color: "#64748b" }}>/{total}</span>
    </div>
  );
};

// ─── Main Component ───────────────────────────────────────────────────────────

const LeetCodeProfile: React.FC<LeetCodeProfileProps> = ({
  username = "mayank_chaudharyy",
  theme = "dark",
}) => {
  const [stats, setStats] = useState<LeetCodeStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const dark = theme === "dark";

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://leetcode-stats-api.herokuapp.com/${username}`
      );
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data: LeetCodeStats = await res.json();
      if (data.status !== "success") throw new Error("User not found");
      setStats(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to fetch stats");
    } finally {
      setLoading(false);
    }
  }, [username]);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  // ── Bar chart data
  const barData = stats
    ? [
        { name: "Easy", solved: stats.easySolved, total: stats.totalEasy, color: "#22c55e" },
        { name: "Medium", solved: stats.mediumSolved, total: stats.totalMedium, color: "#f59e0b" },
        { name: "Hard", solved: stats.hardSolved, total: stats.totalHard, color: "#ef4444" },
      ]
    : [];

  // ── Heatmap
  const heatWeeks = stats ? buildHeatmapWeeks(stats.submissionCalendar) : [];
  const totalSubmissions = stats
    ? Object.values(stats.submissionCalendar).reduce((a, b) => a + b, 0)
    : 0;

  // ── Solve %
  const overallPct = stats
    ? ((stats.totalSolved / stats.totalQuestions) * 100).toFixed(1)
    : "0";

  const days = ["S", "M", "T", "W", "T", "F", "S"];

  // ─── Styles ─────────────────────────────────────────────────────────────────

  const card: React.CSSProperties = {
    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
    background: dark
      ? "linear-gradient(135deg, #0d1117 0%, #0f172a 50%, #0d1117 100%)"
      : "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
    color: dark ? "#e2e8f0" : "#1e293b",
    borderRadius: 20,
    padding: "28px 28px 20px",
    maxWidth: 680,
    width: "100%",
    boxShadow: dark
      ? "0 0 0 1px #1e293b, 0 20px 60px rgba(0,0,0,0.6), 0 0 80px rgba(14,165,233,0.05)"
      : "0 4px 32px rgba(0,0,0,0.12)",
    position: "relative",
    overflow: "hidden",
    boxSizing: "border-box",
  };

  const glowBlob: React.CSSProperties = {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(14,165,233,0.08) 0%, transparent 70%)",
    top: -80,
    right: -80,
    pointerEvents: "none",
  };

  const section: React.CSSProperties = {
    background: dark ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.04)",
    border: `1px solid ${dark ? "rgba(255,255,255,0.07)" : "rgba(0,0,0,0.08)"}`,
    borderRadius: 14,
    padding: "16px 18px",
    marginBottom: 12,
  };

  const statPill = (color: string): React.CSSProperties => ({
    background: `${color}18`,
    border: `1px solid ${color}40`,
    color,
    borderRadius: 8,
    padding: "6px 14px",
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 0.5,
  });

  // ─── Render ──────────────────────────────────────────────────────────────────

  if (loading) {
    return (
      <div style={{ ...card, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 200 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            width: 40, height: 40, borderRadius: "50%",
            border: "3px solid #0ea5e9", borderTopColor: "transparent",
            animation: "lc-spin 0.8s linear infinite", margin: "0 auto 12px",
          }} />
          <style>{`@keyframes lc-spin { to { transform: rotate(360deg); } }`}</style>
          <p style={{ color: "#64748b", fontSize: 13 }}>Loading {username}…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ ...card, minHeight: 160 }}>
        <div style={{ textAlign: "center", padding: "20px 0" }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>⚠️</div>
          <p style={{ color: "#ef4444", fontWeight: 700, marginBottom: 4 }}>Failed to load profile</p>
          <p style={{ color: "#64748b", fontSize: 12, marginBottom: 16 }}>{error}</p>
          <button
            onClick={fetchStats}
            style={{
              background: "#0ea5e9", color: "#fff", border: "none",
              borderRadius: 8, padding: "8px 20px", cursor: "pointer",
              fontFamily: "inherit", fontSize: 13, fontWeight: 700,
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div style={card}>
      <div style={glowBlob} />

      {/* ── Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20, flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          {/* Avatar placeholder */}
          <div style={{
            width: 52, height: 52, borderRadius: 14,
            background: "linear-gradient(135deg, #0ea5e9, #6366f1)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, fontWeight: 900, color: "#fff",
            boxShadow: "0 4px 16px rgba(14,165,233,0.4)",
          }}>
            {username[0].toUpperCase()}
          </div>
          <div>
            <div style={{ fontSize: 18, fontWeight: 900, letterSpacing: -0.5, lineHeight: 1.2 }}>
              {username}
            </div>
            <a
              href={`https://leetcode.com/u/${username}/`}
              target="_blank"
              rel="noreferrer"
              style={{ fontSize: 11, color: "#0ea5e9", textDecoration: "none", letterSpacing: 0.5 }}
            >
              leetcode.com/u/{username} ↗
            </a>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <span style={statPill("#f59e0b")}>#{formatNumber(stats.ranking)} Rank</span>
          <span style={statPill("#a78bfa")}>{stats.acceptanceRate.toFixed(1)}% Accept</span>
        </div>
      </div>

      {/* ── Solve Overview */}
      <div style={{ ...section, display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
        {/* Big donut */}
        <div style={{ position: "relative", width: 90, height: 90, flexShrink: 0 }}>
          {(() => {
            const r = 38, circ = 2 * Math.PI * r;
            const dash = (stats.totalSolved / stats.totalQuestions) * circ;
            return (
              <svg width={90} height={90} viewBox="0 0 90 90">
                <circle cx={45} cy={45} r={r} fill="none" stroke={dark ? "#1e2a3a" : "#e2e8f0"} strokeWidth={8} />
                <circle
                  cx={45} cy={45} r={r} fill="none"
                  stroke="url(#solveGrad)" strokeWidth={8}
                  strokeDasharray={`${dash} ${circ - dash}`}
                  strokeLinecap="round"
                  transform="rotate(-90 45 45)"
                />
                <defs>
                  <linearGradient id="solveGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#6366f1" />
                  </linearGradient>
                </defs>
                <text x={45} y={41} textAnchor="middle" fill={dark ? "#e2e8f0" : "#1e293b"} fontSize={16} fontWeight="900">
                  {stats.totalSolved}
                </text>
                <text x={45} y={56} textAnchor="middle" fill="#64748b" fontSize={9}>
                  /{stats.totalQuestions}
                </text>
              </svg>
            );
          })()}
        </div>

        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: "#94a3b8", marginBottom: 10 }}>
            Solved <strong style={{ color: dark ? "#e2e8f0" : "#1e293b" }}>{overallPct}%</strong> of all problems
          </div>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <DonutRing solved={stats.easySolved} total={stats.totalEasy} color="#22c55e" label="Easy" />
            <DonutRing solved={stats.mediumSolved} total={stats.totalMedium} color="#f59e0b" label="Medium" />
            <DonutRing solved={stats.hardSolved} total={stats.totalHard} color="#ef4444" label="Hard" />
          </div>
        </div>
      </div>

      {/* ── Bar Chart */}
      <div style={{ ...section }}>
        <p style={{ fontSize: 11, color: "#64748b", margin: "0 0 10px", textTransform: "uppercase", letterSpacing: 1.2 }}>
          Solved vs Total
        </p>
        <ResponsiveContainer width="100%" height={120}>
          <BarChart data={barData} barCategoryGap="30%">
            <XAxis
              dataKey="name"
              tick={{ fill: "#64748b", fontSize: 11, fontFamily: "inherit" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip
              cursor={{ fill: "rgba(255,255,255,0.04)" }}
              contentStyle={{
                background: "#0f172a", border: "1px solid #1e293b",
                borderRadius: 8, fontFamily: "inherit", fontSize: 12,
              }}
              labelStyle={{ color: "#94a3b8" }}
              itemStyle={{ color: "#e2e8f0" }}
              formatter={(value: number, _name: string, props: { payload?: { total: number } }) => [
                `${value} / ${props.payload?.total ?? "?"}`,
                "Solved",
              ]}
            />
            {/* Total bars (background) */}
            <Bar dataKey="total" radius={[4, 4, 0, 0]} opacity={0.18}>
              {barData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
            {/* Solved bars (foreground) */}
            <Bar dataKey="solved" radius={[4, 4, 0, 0]}>
              {barData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Submission Heatmap */}
      <div style={{ ...section }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
          <p style={{ fontSize: 11, color: "#64748b", margin: 0, textTransform: "uppercase", letterSpacing: 1.2 }}>
            Submission Activity
          </p>
          <span style={{ fontSize: 11, color: "#0ea5e9", fontWeight: 700 }}>
            {totalSubmissions} submissions
          </span>
        </div>

        {/* Day labels */}
        <div style={{ display: "flex", gap: 2, marginBottom: 4, paddingLeft: 0 }}>
          {days.map((d, i) => (
            <div key={i} style={{ width: 10, fontSize: 8, color: "#475569", textAlign: "center", flex: "0 0 10px" }}>
              {i % 2 === 1 ? d : ""}
            </div>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "flex", gap: 3, overflowX: "auto" }}>
          {heatWeeks.map((week, wi) => (
            <div key={wi} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              {week.map((day, di) => (
                <div
                  key={di}
                  title={`${day.date.toDateString()}: ${day.count} submission${day.count !== 1 ? "s" : ""}`}
                  style={{
                    width: 10, height: 10,
                    borderRadius: 2,
                    background: heatColor(day.count, dark),
                    cursor: "default",
                    transition: "transform 0.1s",
                  }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLDivElement).style.transform = "scale(1.4)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLDivElement).style.transform = "scale(1)")}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 8, justifyContent: "flex-end" }}>
          <span style={{ fontSize: 9, color: "#475569" }}>Less</span>
          {[0, 2, 5, 8, 12].map((c) => (
            <div key={c} style={{ width: 10, height: 10, borderRadius: 2, background: heatColor(c, dark) }} />
          ))}
          <span style={{ fontSize: 9, color: "#475569" }}>More</span>
        </div>
      </div>

      {/* ── Extra Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(130px, 1fr))", gap: 10 }}>
        {[
          { label: "Reputation", value: stats.reputation, icon: "⭐" },
          { label: "Contributions", value: formatNumber(stats.contributionPoints), icon: "🎯" },
          { label: "Easy Solved", value: stats.easySolved, icon: "🟢" },
          { label: "Medium Solved", value: stats.mediumSolved, icon: "🟡" },
          { label: "Hard Solved", value: stats.hardSolved, icon: "🔴" },
          { label: "Global Rank", value: `#${formatNumber(stats.ranking)}`, icon: "🏆" },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              background: dark ? "rgba(255,255,255,0.025)" : "rgba(0,0,0,0.03)",
              border: `1px solid ${dark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.07)"}`,
              borderRadius: 12,
              padding: "12px 14px",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <span style={{ fontSize: 16, fontWeight: 900, letterSpacing: -0.5 }}>{item.value}</span>
            <span style={{ fontSize: 10, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.8 }}>
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* ── Footer */}
      <div style={{ marginTop: 16, textAlign: "center", fontSize: 10, color: "#334155", letterSpacing: 0.5 }}>
        Data via leetcode-stats-api · LeetCode® profile of{" "}
        <a href={`https://leetcode.com/u/${username}/`} target="_blank" rel="noreferrer" style={{ color: "#0ea5e9", textDecoration: "none" }}>
          {username}
        </a>
      </div>
    </div>
  );
};

export default LeetCodeProfile;
