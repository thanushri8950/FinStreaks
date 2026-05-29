import { useState } from "react";
import { HiHome, HiChartBar, HiBadgeCheck, HiUser } from "react-icons/hi";

const tabs = [
  { id: "home", icon: HiHome, label: "Home" },
  { id: "analytics", icon: HiChartBar, label: "Analytics" },
  { id: "badges", icon: HiBadgeCheck, label: "Badges" },
  { id: "profile", icon: HiUser, label: "Profile" },
];

function BottomNav({ active = "home", onNavigate }) {
  const [current, setCurrent] = useState(active);

  const handleTap = (id) => {
    setCurrent(id);
    onNavigate?.(id);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 flex pb-5 pt-2 z-50"
      style={{
        background: "rgba(255,249,237,0.92)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderTop: "1px solid rgba(68,34,22,0.08)",
      }}
    >
      {tabs.map(({ id, icon: Icon, label }) => {
        const isActive = current === id;
        return (
          <button
            key={id}
            onClick={() => handleTap(id)}
            className="flex-1 flex flex-col items-center gap-0.5 pt-1 pb-0 border-none bg-transparent cursor-pointer transition-all"
            style={{ outline: "none" }}
          >
            <Icon
              size={22}
              style={{
                color: isActive ? "#442216" : "#C4A882",
                transform: isActive ? "scale(1.1)" : "scale(1)",
                transition: "all 0.15s",
              }}
            />
            <span
              className="text-[10px] font-medium"
              style={{
                fontFamily: isActive ? "'Sora', sans-serif" : "inherit",
                color: isActive ? "#442216" : "#C4A882",
                fontWeight: isActive ? 700 : 500,
              }}
            >
              {label}
            </span>
            {isActive && (
              <div className="w-1 h-1 rounded-full mt-0.5" style={{ background: "#F6C453" }} />
            )}
          </button>
        );
      })}
    </nav>
  );
}

export default BottomNav;