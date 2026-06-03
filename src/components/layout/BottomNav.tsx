"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Briefcase, User, CalendarDays } from "lucide-react";

const NAV_ITEMS = [
  { href: "/trabajo",  label: "Trabajo",  icon: Briefcase   },
  { href: "/hoy",      label: "Hoy",      icon: CalendarDays },
  { href: "/personal", label: "Personal", icon: User        },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 bg-surface-1/90 backdrop-blur-md border-t border-border safe-area-pb">
      <div className="flex items-center justify-around px-2 h-16">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-1 flex-1 py-2 rounded-xl transition-colors ${
                active ? "text-white" : "text-zinc-600 hover:text-zinc-300"
              }`}
            >
              <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
