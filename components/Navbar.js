"use client";
import { useState } from "react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { useUser } from "@/lib/useUser";
import { api } from "@/lib/api";
import LogoMark from "./LogoMark";
import ThemeToggle from "./ThemeToggle";

const LINKS = [["/", "Home"], ["/#about", "About"], ["/#why", "Why Us"], ["/#results", "Turfs"], ["/#contact", "Contact"]];

export const Logo = ({ big = false }) => (
  <span className="logo-link flex items-center gap-2 font-extrabold tracking-tight text-white sm:gap-2.5">
    <LogoMark className={big ? "h-10 w-10 sm:h-12 sm:w-12" : "h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10"} />
    <span className={big ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl lg:text-2xl"}>
      Turf<span className="text-gradient logo-word">Book</span>
    </span>
  </span>
);

export default function Navbar() {
  const { data: user } = useUser();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);

  async function logout() {
    await api("/auth/logout", { method: "POST" });
    queryClient.clear();
    window.location.assign("/");
  }

  return (
    <nav className="sticky top-0 z-30 bg-navy-900/95 text-white backdrop-blur print:hidden">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link href="/" aria-label="TurfBook home" className="shrink-0"><Logo /></Link>

        <div className="hidden items-center gap-7 text-sm md:flex">
          {LINKS.map(([href, label]) => (
            <Link key={label} href={href} className="text-gray-300 transition hover:text-emerald-500">{label}</Link>
          ))}
        </div>

        <div className="flex items-center gap-2 text-sm">
          <ThemeToggle />
          {user ? (
            <>
              <Link href="/dashboard" className="flex items-center gap-2 rounded-xl px-2 py-1.5 hover:bg-white/10">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 font-bold">{user.name?.[0]?.toUpperCase()}</span>
                <span className="hidden sm:block">
                  <span className="block leading-tight">Dashboard</span>
                  <span className="block text-xs capitalize leading-tight text-gray-400">{user.role}</span>
                </span>
              </Link>
              <button onClick={logout} className="rounded-xl bg-white/10 px-3 py-2 hover:bg-white/20">Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className="rounded-xl bg-white/10 px-4 py-2 hover:bg-white/20">Log in</Link>
              <Link href="/register" className="btn hidden !py-2 sm:inline-flex">Register</Link>
            </>
          )}
          <button className="rounded-xl bg-white/10 px-3 py-2 md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
        </div>
      </div>
      {open && (
        <div className="flex flex-col gap-1 border-t border-white/10 px-4 pb-3 md:hidden">
          {LINKS.map(([href, label]) => (
            <Link key={label} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2 text-gray-200 hover:bg-white/10">{label}</Link>
          ))}
        </div>
      )}
    </nav>
  );
}
