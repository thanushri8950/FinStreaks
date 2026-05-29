function Landing({ onStart }) {
  return (
    <div className="min-h-screen bg-[#FFF9ED] flex flex-col relative overflow-hidden">

      {/* Ambient orbs */}
      <div className="absolute w-72 h-72 rounded-full top-[-80px] right-[-80px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #FBDFA2 0%, transparent 70%)" }} />
      <div className="absolute w-52 h-52 rounded-full bottom-24 left-[-60px] pointer-events-none opacity-40"
        style={{ background: "radial-gradient(circle, #F6C453 0%, transparent 70%)" }} />

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 pt-16 pb-10 text-center">

        {/* Bee mascot */}
        <div
          className="w-[120px] h-[120px] rounded-full bg-[#FBDFA2] flex items-center justify-center mb-8 animate-buzz"
          style={{
            boxShadow: "0 0 0 16px rgba(246,196,83,0.15), 0 0 0 32px rgba(246,196,83,0.07)",
          }}
        >
          <span className="text-[56px] select-none" style={{ filter: "drop-shadow(0 4px 12px rgba(68,34,22,0.2))" }}>
            🐝
          </span>
        </div>

        <h1 className="text-[42px] font-extrabold text-[#442216] leading-none tracking-tight mb-3"
          style={{ fontFamily: "'Sora', sans-serif" }}>
          FinStreaks
        </h1>

        <p className="text-[15px] text-[#8B6B55] leading-relaxed mb-5">
          Track Money. Build Streaks.<br />Grow Wealth.
        </p>

        {/* Feature pills */}
        <div className="flex gap-2 flex-wrap justify-center mb-9">
          {["🔥 Streaks", "⭐ XP & Levels", "🎯 Daily Quests"].map((pill) => (
            <span
              key={pill}
              className="text-xs font-medium text-[#6B4226] px-3.5 py-1.5 rounded-full border"
              style={{ background: "rgba(246,196,83,0.2)", borderColor: "rgba(246,196,83,0.4)" }}
            >
              {pill}
            </span>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={onStart}
          className="w-full py-[18px] rounded-[18px] text-[16px] font-bold text-[#442216] transition-all active:scale-[0.98]"
          style={{
            fontFamily: "'Sora', sans-serif",
            background: "#F6C453",
            boxShadow: "0 8px 24px rgba(246,196,83,0.45), inset 0 -2px 0 rgba(68,34,22,0.15)",
          }}
        >
          Start My Journey →
        </button>

        <button className="mt-4 text-sm text-[#A08070] py-2">
          I already have an account
        </button>
      </div>

      <div className="text-center pb-7 text-xs text-[#C4A882]">
        Personal Finance · Made Addictive
      </div>
    </div>
  );
}

export default Landing;