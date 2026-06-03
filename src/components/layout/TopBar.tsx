"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Settings } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

export function TopBar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  };

  return (
    <header className="fixed top-0 inset-x-0 z-40 h-12 bg-surface/80 backdrop-blur-md border-b border-border flex items-center justify-between px-4">
      <span className="text-sm font-semibold text-white tracking-tight">GTD</span>
      <div className="flex items-center gap-1">
        <Link
          href="/configuracion"
          className={`p-1.5 rounded-lg transition-colors ${
            pathname === "/configuracion"
              ? "text-white bg-surface-2"
              : "text-zinc-500 hover:text-white hover:bg-surface-2"
          }`}
        >
          <Settings size={16} />
        </Link>
        <button
          onClick={handleLogout}
          className="p-1.5 text-zinc-500 hover:text-white transition-colors rounded-lg hover:bg-surface-2"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
