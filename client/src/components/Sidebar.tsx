import React from "react";
import { Link, useLocation } from "wouter";

type NavItem = {
  href: string;
  label: string;
  icon: string;
};

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Lobby", icon: "🏠" },
  { href: "/video", label: "Video Creator", icon: "🎬" },
  { href: "/studio", label: "Studio Board", icon: "🎛️" },
  { href: "/ai", label: "AI Assistant", icon: "🧠" },
  { href: "/courses", label: "Courses", icon: "📚" },
  { href: "/profile", label: "Profile", icon: "👤" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <aside className="hidden md:flex md:flex-col md:w-56 bg-zinc-950 border-r border-zinc-800/80 px-4 py-5 gap-6">
      {/* Brand */}
      <div className="flex items-center gap-2">
        <div className="h-9 w-9 rounded-xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-lg">
          D
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-tight">
            Dean’z Elite
          </span>
          <span className="text-[11px] text-zinc-400">
            AI Production Studio
          </span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 flex flex-col gap-1 text-xs">
        {NAV_ITEMS.map((item) => {
          const isActive =
            location === item.href ||
            (item.href !== "/" && location.startsWith(item.href));

          return (
            <Link key={item.href} href={item.href}>
              <a
                className={
                  "flex items-center gap-3 px-3 py-2 rounded-xl border text-[12px] transition-colors " +
                  (isActive
                    ? "border-emerald-400/70 bg-emerald-500/10 text-emerald-200"
                    : "border-zinc-800/80 bg-zinc-950/60 text-zinc-400 hover:border-emerald-400/60 hover:text-emerald-200")
                }
              >
                <span className="text-lg">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </a>
            </Link>
          );
        })}
      </nav>

      {/* Footer hint */}
      <div className="text-[11px] text-zinc-500">
        Tip: Keep this tab open beside your other tools for fast switching and
        multitasking.
      </div>
    </aside>
  );
}