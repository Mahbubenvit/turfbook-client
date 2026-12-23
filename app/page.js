"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { SPORTS } from "@/lib/sports";
import { Empty, ErrorText } from "@/components/States";
import HeroSports from "@/components/HeroSports";
import TurfCard, { TurfSkeleton } from "@/components/TurfCard";

const INITIAL = { search: "", sport: "", location: "", maxPrice: "", sort: "newest", page: 1 };

function useDebounced(value, ms = 400) {
  const [v, setV] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setV(value), ms);
    return () => clearTimeout(t);
  }, [value, ms]);
  return v;
}

export default function HomePage() {
  const [filters, setFilters] = useState(INITIAL);
  const searchText = useDebounced(filters.search);
  const meta = useQuery({ queryKey: ["turf-meta"], queryFn: () => api("/turfs/meta") });

  // location-কে search হিসেবেই পাঠাই; খালি filter বাদ যায়; filtering হয় server-এ
  const params = { ...filters, search: searchText || filters.location };
  delete params.location;
  const query = new URLSearchParams(Object.entries(params).filter(([, v]) => v !== "")).toString();

  const { data, isLoading, isFetching, error } = useQuery({
    queryKey: ["turfs", query],
    queryFn: () => api(`/turfs?${query}`),
    placeholderData: keepPreviousData,
  });

  const set = (patch) => setFilters((f) => ({ ...f, ...patch, page: 1 }));
  const active = filters.search || filters.sport || filters.location || filters.maxPrice;
  const m = meta.data;

  function scrollToResults() {
    document.getElementById("results")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="space-y-20">
      {/* Hero */}
      <section className="relative left-1/2 -mt-4 w-screen -translate-x-1/2 bg-gradient-to-br from-navy-900 via-[#2a1c40] to-navy-800 pb-24 pt-12 text-white">
        <div className="pointer-events-none absolute right-10 top-10 h-80 w-80 rounded-full bg-emerald-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -left-10 bottom-0 h-72 w-72 rounded-full bg-fuchsia-600/20 blur-3xl" />
        <div className="pointer-events-none absolute left-1/3 top-0 h-60 w-60 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 lg:grid-cols-2">
          <div>
            <p className="text-gray-300">Have any sports plan today?</p>
            <h1 className="mt-3 text-4xl font-bold leading-tight sm:text-5xl">
              Score Big with <span className="text-gradient">Seamless</span> Sports Bookings.
            </h1>
            <form onSubmit={(e) => { e.preventDefault(); scrollToResults(); }}
              className="mt-8 flex flex-col gap-2 rounded-2xl bg-white/10 p-2 backdrop-blur lg:flex-row">
              <label className="flex flex-1 items-center gap-2 rounded-xl px-3 py-2">
                <span className="text-emerald-500">📍</span>
                <input className="w-full bg-transparent text-white outline-none placeholder:text-gray-400" placeholder="Turf name or area"
                  maxLength={50} value={filters.search} onChange={(e) => set({ search: e.target.value, location: "" })} />
              </label>
              <label className="flex items-center gap-2 rounded-xl px-3 py-2 lg:border-l lg:border-white/20">
                <span className="text-emerald-500">▦</span>
                <select className="w-full bg-transparent text-gray-200 outline-none" value={filters.sport} onChange={(e) => set({ sport: e.target.value })}>
                  <option value="" className="text-black">Game category</option>
                  {Object.entries(SPORTS).map(([key, v]) => <option key={key} value={key} className="text-black">{v.label}</option>)}
                </select>
              </label>
              <button className="btn whitespace-nowrap !rounded-xl !px-6 !py-3">🔍 Find Turf</button>
            </form>
            {m && m.total > 0 && (
              <div className="mt-5 flex flex-wrap gap-2 text-sm">
                <span className="rounded-full bg-white/10 px-3 py-1">🏟️ {m.total} turfs</span>
                <span className="rounded-full bg-white/10 px-3 py-1">📍 {m.locations.length} cities</span>
                <span className="rounded-full bg-white/10 px-3 py-1">💸 from ৳{m.minPrice}/hr</span>
              </div>
            )}
          </div>
          <div className="hidden md:block">
            <HeroSports onPick={(key) => { set({ sport: key }); scrollToResults(); }} />
          </div>
        </div>
      </section>

      {/* Sport strip */}
      <section className="relative z-10 -mt-32 flex justify-center px-2">
        <div className="flex flex-wrap items-center justify-center gap-4 rounded-3xl bg-white px-6 py-4 shadow-xl sm:gap-7">
          {Object.entries(SPORTS).map(([key, v]) => (
            <button key={key} title={v.label} aria-label={v.label}
              onClick={() => { set({ sport: filters.sport === key ? "" : key }); scrollToResults(); }}
              className="group flex flex-col items-center gap-1.5">
              <span className={`flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br text-3xl shadow-md transition group-hover:-translate-y-1 group-hover:scale-110 sm:h-16 sm:w-16 ${v.gradient} ${filters.sport === key ? "pulse-ring ring-4 ring-offset-2 ring-emerald-400" : ""}`}>
                {v.icon}
              </span>
              <span className={`text-xs font-medium ${filters.sport === key ? "text-emerald-700" : "text-gray-500"}`}>{v.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto grid max-w-5xl scroll-mt-20 items-center gap-10 md:grid-cols-2">
        <div className="relative flex h-72 items-center justify-center">
          <div className="absolute h-64 w-64 rounded-full bg-emerald-100" />
          <span className="relative text-9xl">🏀</span>
          <span className="absolute bottom-6 left-10 text-5xl">👟</span>
        </div>
        <div>
          <p className="text-sm text-emerald-700">- About</p>
          <h2 className="mt-1 text-3xl font-bold">Let’s know <span className="text-emerald-600">About us</span></h2>
          <p className="mt-4 text-gray-600">TurfBook connects players with turf owners. Search by sport, area and price, see which hours are free and book a slot in a few taps.</p>
          <p className="mt-3 text-gray-600">Turf owners list their grounds, set the hours and price, and approve bookings from their own dashboard, while payments are handled securely online.</p>
          <a href="#why" className="btn mt-6 !rounded-lg">Read more →</a>
        </div>
      </section>

      {/* Why us */}
      <section id="why" className="scroll-mt-20 space-y-8 text-center">
        <div>
          <h2 className="text-3xl font-bold">Why <span className="text-emerald-600">TurfBook</span></h2>
          <p className="mx-auto mt-2 max-w-xl text-gray-500">Everything you need to find, book and manage a turf in one place.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["⏱️", "Live availability", "Booked hours are blocked instantly, so a slot can never be double booked."],
            ["💳", "Secure payment", "Pay online with Stripe. The server verifies every payment before confirming."],
            ["↩️", "Easy refunds", "Cancel a paid booking and the money goes back to you automatically."],
            ["📊", "Owner dashboard", "Owners manage turfs, approve requests and track revenue."],
          ].map(([icon, title, text]) => (
            <div key={title} className="card space-y-2 text-left transition hover:-translate-y-1 hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-2xl">{icon}</span>
              <p className="font-semibold">{title}</p>
              <p className="text-sm text-gray-600">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Results */}
      <section id="results" className="scroll-mt-20 space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-3xl font-bold">Explore <span className="text-emerald-600">Turfs</span></h2>
            <p className="text-sm text-gray-500">
              {data ? `${data.total} turf${data.total === 1 ? "" : "s"} found` : "Loading turfs..."}
              {isFetching && !isLoading && " · updating"}
            </p>
          </div>
          <select className="input !w-auto" value={filters.sort} onChange={(e) => set({ sort: e.target.value })} aria-label="Sort">
            <option value="newest">Newest first</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
          </select>
        </div>

        {/* Filters */}
        <div className="card space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-gray-600">Sport</span>
            <button className={`chip ${!filters.sport ? "chip-active" : ""}`} onClick={() => set({ sport: "" })}>All</button>
            {Object.entries(SPORTS).map(([key, s]) => (
              <button key={key} className={`chip ${filters.sport === key ? "chip-active" : ""}`} onClick={() => set({ sport: key })}>
                {s.icon} {s.label}{m?.sports[key] ? ` (${m.sports[key]})` : ""}
              </button>
            ))}
          </div>

          {m?.locations.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-medium text-gray-600">City</span>
              {m.locations.map((l) => (
                <button key={l.name} className={`chip ${filters.location === l.name ? "chip-active" : ""}`}
                  onClick={() => set({ location: filters.location === l.name ? "" : l.name, search: "" })}>
                  📍 {l.name} <span className="opacity-60">({l.count})</span>
                </button>
              ))}
            </div>
          )}

          {m && m.maxPrice > m.minPrice && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-medium text-gray-600">Max price</span>
              <input type="range" className="max-w-xs flex-1 accent-emerald-700" min={m.minPrice} max={m.maxPrice} step="50"
                value={filters.maxPrice || m.maxPrice}
                onChange={(e) => set({ maxPrice: Number(e.target.value) >= m.maxPrice ? "" : e.target.value })} />
              <span className="text-sm font-semibold text-emerald-700">৳{filters.maxPrice || m.maxPrice} /hr</span>
            </div>
          )}

          {active && (
            <button className="text-sm font-medium text-emerald-700 underline" onClick={() => setFilters(INITIAL)}>
              Clear all filters
            </button>
          )}
        </div>

        <ErrorText error={error} />
        {isLoading && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => <TurfSkeleton key={i} />)}
          </div>
        )}
        {data?.turfs.length === 0 && <Empty text="No turf matches your filters" hint="Try another sport, area or a higher price." />}

        <div className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 transition ${isFetching ? "opacity-70" : ""}`}>
          {data?.turfs.map((turf) => <TurfCard key={turf._id} turf={turf} />)}
        </div>

        {data?.totalPages > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            <button className="btn-ghost" disabled={filters.page <= 1} onClick={() => setFilters({ ...filters, page: filters.page - 1 })}>← Prev</button>
            {Array.from({ length: data.totalPages }, (_, i) => i + 1).map((n) => (
              <button key={n} onClick={() => setFilters({ ...filters, page: n })}
                className={`h-10 w-10 rounded-xl border ${n === filters.page ? "border-emerald-700 bg-emerald-700 text-white" : "border-gray-300 bg-white hover:bg-gray-100"}`}>
                {n}
              </button>
            ))}
            <button className="btn-ghost" disabled={filters.page >= data.totalPages} onClick={() => setFilters({ ...filters, page: filters.page + 1 })}>Next →</button>
          </div>
        )}
      </section>

      {/* Enlist CTA */}
      <section className="flex flex-col items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-emerald-100 to-orange-50 p-8 sm:flex-row sm:p-12">
        <div className="max-w-lg">
          <h2 className="text-3xl font-bold">Enlist your turf &amp; <span className="text-emerald-600">Get Bookings.</span></h2>
          <p className="mt-3 text-gray-600">List your ground, set your hours and price, and let players book and pay online. You approve every booking from your dashboard.</p>
          <Link href="/register?role=owner" className="btn mt-6 !rounded-lg">Enlist Now →</Link>
        </div>
        <div className="text-8xl">🏟️</div>
      </section>
    </div>
  );
}
