"use client";

import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";

export default function SignOutButton({ compact = false }: { compact?: boolean }) {
  const router = useRouter();

  const handleSignOut = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleSignOut}
        aria-label="Sign out"
        className="p-2 text-ink/50 hover:text-plum"
      >
        <LogOut size={18} />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleSignOut}
      className="mt-2 flex w-full items-center gap-2 rounded-xl px-2 py-2 text-sm text-ink/60 transition-colors hover:bg-lavender-50 hover:text-plum"
    >
      <LogOut size={16} />
      Sign Out
    </button>
  );
}
