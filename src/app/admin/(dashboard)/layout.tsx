import { cookies } from "next/headers";
import Link from "next/link";
import { LayoutDashboard, Package, ClipboardList } from "lucide-react";
import { verifySessionToken, ADMIN_COOKIE_NAME } from "@/lib/auth";
import SignOutButton from "@/components/admin/SignOutButton";

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Middleware already enforces auth for this route; this read is only to
  // display the signed-in admin's name in the header.
  const token = cookies().get(ADMIN_COOKIE_NAME)?.value;
  const session = token ? await verifySessionToken(token) : null;

  return (
    <div className="flex min-h-screen bg-ivory-light">
      <aside className="hidden w-60 shrink-0 flex-col border-r border-plum/10 bg-white px-4 py-6 sm:flex">
        <Link href="/admin" className="flex flex-col leading-none px-2">
          <span className="font-display text-xl text-plum">Visista</span>
          <span className="text-[10px] tracking-[0.3em] text-gold-dark">ADMIN</span>
        </Link>

        <nav className="mt-8 flex flex-1 flex-col gap-1">
          <SidebarLink href="/admin" icon={LayoutDashboard} label="Dashboard" />
          <SidebarLink href="/admin/products" icon={Package} label="Products" />
          <SidebarLink href="/admin/orders" icon={ClipboardList} label="Orders" />
        </nav>

        <div className="border-t border-plum/10 pt-4">
          <p className="truncate px-2 text-xs text-ink/45">{session?.email}</p>
          <SignOutButton />
        </div>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between border-b border-plum/10 bg-white px-4 py-3 sm:hidden">
          <span className="font-display text-lg text-plum">Visista Admin</span>
          <SignOutButton compact />
        </header>
        <div className="p-4 sm:p-8">{children}</div>
      </div>
    </div>
  );
}

function SidebarLink({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof LayoutDashboard;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm text-ink/70 transition-colors hover:bg-lavender-50 hover:text-plum"
    >
      <Icon size={17} strokeWidth={1.8} />
      {label}
    </Link>
  );
}
