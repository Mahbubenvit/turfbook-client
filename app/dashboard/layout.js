"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import RequireAuth from "@/components/RequireAuth";
import { useUser } from "@/lib/useUser";

// প্রতিটা role-এর নিজের menu
const MENUS = {
  player: [
    ["/dashboard", "Overview"],
    ["/dashboard/bookings", "My bookings"],
    ["/", "Browse turfs"],
  ],
  owner: [
    ["/dashboard", "Overview"],
    ["/dashboard/turfs", "My turfs"],
    ["/dashboard/requests", "Booking requests"],
  ],
  admin: [
    ["/dashboard", "Overview"],
    ["/dashboard/users", "Users"],
    ["/dashboard/payments", "Payments"],
  ],
};

function Shell({ children }) {
  const { data: user } = useUser();
  const path = usePathname();
  return (
    <div className="flex flex-col gap-4 md:flex-row">
      <aside className="md:w-52 md:shrink-0">
        <p className="mb-2 text-xs uppercase tracking-wide text-gray-500">{user.role} dashboard</p>
        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {MENUS[user.role].map(([href, label]) => (
            <Link key={href} href={href}
              className={`whitespace-nowrap rounded-lg px-3 py-2 ${path === href ? "bg-emerald-700 text-white" : "bg-white hover:bg-gray-100"}`}>
              {label}
            </Link>
          ))}
        </nav>
      </aside>
      <section className="min-w-0 flex-1">{children}</section>
    </div>
  );
}

export default function Layout({ children }) {
  return (
    <RequireAuth>
      <Shell>{children}</Shell>
    </RequireAuth>
  );
}
