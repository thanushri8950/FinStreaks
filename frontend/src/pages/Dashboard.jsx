import { useState, useEffect } from "react";
import BottomNav from "../components/BottomNav";

// ── XP Card ──────────────────────────────────────────────────────────────────
function XPCard({ level = 3, title = "Honey Saver 🍯", xp = 430, xpNext = 700 }) {
  const pct = Math.round((xp / xpNext) * 100);
  return (
    <div
      className="rounded-3xl p-5 mb-3.5 relative overflow-hidden"
      style={{ background: "#442216" }}
    >
      <div
        className="absolute w-44 h-44 rounded-full top-[-60px] right-[-40px] pointer-events-none"
        style={{ background: "rgba(246,196,83,0.08)" }}
      />
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-xs font-semibold text-[#FBDFA2] opacity-60 tracking-wide mb-1">
            LEVEL {level}
          </p>
          <h2
            className="text-xl font-bold text-[#FFF9ED]"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            {title}
          </h2>
        </div>
        <div
          className="rounded-xl px-3 py-2 text-center"
          style={{
            background: "rgba(246,196,83,0.15)",
            border: "1px solid rgba(246,196,83,0.25)",
          }}
        >
          <p
            className="text-[22px] font-extrabold text-[#F6C453] leading-none"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            {xp}
          </p>
          <p className="text-[10px] text-[#FBDFA2] opacity-60 mt-0.5">XP</p>
        </div>
      </div>
      <div className="h-2 rounded-full" style={{ background: "rgba(255,255,255,0.1)" }}>
        <div
          className="h-2 rounded-full transition-all duration-1000"
          style={{
            width: `${pct}%`,
            background: "linear-gradient(90deg, #F6C453, #FBDFA2)",
          }}
        />
      </div>
      <div className="flex justify-between mt-1.5 text-[11px]" style={{ color: "rgba(251,223,162,0.45)" }}>
        <span>{xp} / {xpNext} XP to Level {level + 1}</span>
        <span>{pct}%</span>
      </div>
    </div>
  );
}

// ── Streak Cards ──────────────────────────────────────────────────────────────
function StreakCards({ streaks }) {
  return (
    <div className="grid grid-cols-3 gap-2.5 mb-3.5">
      {streaks.map(({ icon, count, label }) => (
        <div
          key={label}
          className="bg-white rounded-[18px] py-3.5 px-2 text-center"
          style={{ boxShadow: "0 2px 12px rgba(68,34,22,0.06)" }}
        >
          <div className="text-[22px] mb-1">{icon}</div>
          <div
            className="text-[22px] font-extrabold text-[#442216] leading-none"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            {count}
          </div>
          <div className="text-[10px] text-[#A08070] font-medium mt-0.5">{label}</div>
          <div className="w-1.5 h-1.5 rounded-full bg-[#F6C453] mx-auto mt-1.5" />
        </div>
      ))}
    </div>
  );
}

// ── Financial Health Card ─────────────────────────────────────────────────────
function HealthCard({ score = 87, metrics }) {
  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (score / 100) * circumference;
  return (
    <div
      className="bg-white rounded-3xl p-5 mb-3.5"
      style={{ boxShadow: "0 2px 12px rgba(68,34,22,0.06)" }}
    >
      <div className="flex justify-between items-center mb-3.5">
        <h3
          className="text-[15px] font-bold text-[#442216]"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          Financial Health
        </h3>
        <span
          className="text-[11px] font-medium px-2.5 py-1 rounded-full"
          style={{ background: "#EDF7EE", color: "#2D7A38" }}
        >
          ↑ +3 this week
        </span>
      </div>
      <div className="flex items-center gap-5">
        {/* Ring */}
        <div className="relative w-[90px] h-[90px] flex-shrink-0">
          <svg
            width="90"
            height="90"
            viewBox="0 0 90 90"
            style={{ transform: "rotate(-90deg)" }}
          >
            <circle cx="45" cy="45" r="36" fill="none" stroke="#F5EFE8" strokeWidth="9" />
            <circle
              cx="45"
              cy="45"
              r="36"
              fill="none"
              stroke="#F6C453"
              strokeWidth="9"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
            />
          </svg>
          <div
            className="absolute inset-0 flex items-center justify-center text-[26px] font-extrabold text-[#442216]"
            style={{ fontFamily: "'Sora', sans-serif" }}
          >
            {score}
          </div>
        </div>
        {/* Metrics */}
        <div className="flex-1 flex flex-col gap-2">
          {metrics.map(({ name, value }) => (
            <div key={name} className="flex items-center gap-2">
              <span className="text-[12px] text-[#A08070] w-12 flex-shrink-0">{name}</span>
              <div className="flex-1 h-[5px] rounded-full bg-[#F5EFE8]">
                <div
                  className="h-[5px] rounded-full bg-[#F6C453]"
                  style={{ width: `${value}%` }}
                />
              </div>
              <span
                className="text-[12px] font-semibold text-[#442216] w-8 text-right"
                style={{ fontFamily: "'Sora', sans-serif" }}
              >
                {value}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ── Daily Quest Card ──────────────────────────────────────────────────────────
function QuestCard({ quest }) {
  const pct = Math.round((quest.spent / quest.limit) * 100);
  return (
    <div
      className="rounded-3xl p-5 mb-3.5 relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #F6C453 0%, #FBDFA2 100%)" }}
    >
      <div
        className="absolute right-[-20px] top-[-20px] text-[80px] opacity-10 pointer-events-none select-none"
        aria-hidden
      >
        🎯
      </div>
      <p className="text-[11px] font-semibold text-[#6B4226] tracking-wide mb-1.5 uppercase">
        🎯 Daily Quest
      </p>
      <h3
        className="text-[17px] font-bold text-[#442216] mb-0.5"
        style={{ fontFamily: "'Sora', sans-serif" }}
      >
        {quest.title}
      </h3>
      <p className="text-[13px] text-[#6B4226] mb-3.5">{quest.description}</p>
      <div className="h-[9px] rounded-full" style={{ background: "rgba(255,255,255,0.5)" }}>
        <div
          className="h-[9px] rounded-full bg-[#442216]"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between items-center mt-2">
        <span
          className="text-[12px] font-bold text-[#442216]"
          style={{ fontFamily: "'Sora', sans-serif" }}
        >
          +{quest.xp} XP
        </span>
        <span className="text-[12px] text-[#6B4226]">
          ₹{quest.spent} / ₹{quest.limit} used
        </span>
      </div>
    </div>
  );
}

// ── Bee Says Card ─────────────────────────────────────────────────────────────
function BeeSaysCard({ message }) {
  return (
    <div
      className="bg-white rounded-3xl p-[18px] mb-3.5 flex items-start gap-3"
      style={{ boxShadow: "0 2px 12px rgba(68,34,22,0.06)" }}
    >
      <div
        className="w-11 h-11 rounded-[14px] bg-[#FBDFA2] flex items-center justify-center text-2xl flex-shrink-0"
      >
        🐝
      </div>
      <div>
        <p className="text-[11px] font-semibold text-[#F6C453] tracking-wide mb-1">
          BUZZY SAYS
        </p>
        <p className="text-[13px] text-[#6B4226] leading-relaxed">{message}</p>
      </div>
    </div>
  );
}

// ── Dashboard ─────────────────────────────────────────────────────────────────
function Dashboard() {
  const [greeting, setGreeting] = useState("Good Morning");

  useEffect(() => {
    const h = new Date().getHours();
    if (h >= 12 && h < 17) setGreeting("Good Afternoon");
    else if (h >= 17) setGreeting("Good Evening");
  }, []);

  const streaks = [
    { icon: "💰", count: 12, label: "Budget" },
    { icon: "🐷", count: 7, label: "Saving" },
    { icon: "🚫", count: 3, label: "No Impulse" },
  ];

  const metrics = [
    { name: "Budget", value: 90 },
    { name: "Savings", value: 75 },
    { name: "Streak", value: 80 },
  ];

  const quest = {
    title: "Budget Warrior",
    description: "Stay below ₹500 in spending today",
    spent: 350,
    limit: 500,
    xp: 50,
  };

  return (
    <div className="min-h-screen bg-[#FFF9ED]">

      {/* Header */}
      <div className="px-5 pt-14 pb-2">
        <div className="flex justify-between items-start">
          <div>
            <h1
              className="text-[26px] font-bold text-[#442216] mb-0.5"
              style={{ fontFamily: "'Sora', sans-serif" }}
            >
              {greeting} 👋
            </h1>
            <p className="text-[14px] text-[#A08070]">Welcome back to your hive.</p>
            <div
              className="inline-flex items-center gap-1.5 mt-3 px-3 py-1.5 rounded-full text-[13px] font-semibold"
              style={{
                fontFamily: "'Sora', sans-serif",
                background: "#442216",
                color: "#FBDFA2",
              }}
            >
              🔥 12 day streak
            </div>
          </div>
          <div className="w-10 h-10 rounded-[14px] bg-[#FBDFA2] flex items-center justify-center text-lg cursor-pointer">
            🧑
          </div>
        </div>
      </div>

      {/* Scrollable content */}
      <div className="px-4 pb-28 overflow-y-auto">
        <XPCard />
        <StreakCards streaks={streaks} />
        <HealthCard score={87} metrics={metrics} />
        <QuestCard quest={quest} />
        <BeeSaysCard message="Amazing work! You're 12 days into your budget streak. Keep it up and unlock the Gold Hive badge! 🏆" />
      </div>

      {/* FAB */}
      <button
        className="fixed bottom-[78px] right-5 w-[54px] h-[54px] rounded-[17px] flex items-center justify-center text-3xl text-[#F6C453] border-none z-50 active:scale-95 transition-transform"
        style={{
          background: "#442216",
          boxShadow: "0 8px 20px rgba(68,34,22,0.35)",
        }}
        aria-label="Add Expense"
      >
        +
      </button>

      <BottomNav />
    </div>
  );
}

export default Dashboard;