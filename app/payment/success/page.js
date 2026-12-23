"use client";
import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { SPORTS, fmtRange } from "@/lib/sports";
import RequireAuth from "@/components/RequireAuth";
import { Loading, ErrorText } from "@/components/States";

const CONFETTI = ["#f26b1d", "#fbbf24", "#f43f5e", "#38bdf8", "#34d399", "#a78bfa"];

function Row({ label, children }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2 text-sm">
      <span className="text-gray-500">{label}</span>
      <span className="text-right font-medium">{children}</span>
    </div>
  );
}

function Confirm() {
  const sessionId = useSearchParams().get("session_id");
  const queryClient = useQueryClient();
  // server Stripe-কে জিজ্ঞেস করে payment যাচাই করে
  const { data, isLoading, error } = useQuery({
    queryKey: ["confirm", sessionId],
    queryFn: async () => {
      const result = await api("/bookings/confirm", { method: "POST", body: { sessionId } });
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      return result;
    },
  });

  if (isLoading) return <Loading />;
  if (error) {
    return (
      <div className="card mx-auto max-w-md space-y-3 text-center">
        <p className="text-4xl">⚠️</p>
        <ErrorText error={error} />
        <Link href="/dashboard/bookings" className="btn">My bookings</Link>
      </div>
    );
  }

  const { booking: b, card } = data;
  const refunded = b.paymentStatus !== "paid";
  const sport = SPORTS[b.turf?.sport];
  const steps = [
    ["Paid", true],
    ["Owner approval", ["Approved", "Completed"].includes(b.status)],
    ["Completed", b.status === "Completed"],
  ];

  return (
    <div className="relative mx-auto max-w-md">
      {!refunded && (
        <div className="pointer-events-none absolute inset-x-0 -top-2 h-64 overflow-hidden print:hidden" aria-hidden="true">
          {Array.from({ length: 24 }, (_, i) => (
            <span key={i} className="confetti" style={{
              left: `${(i * 37) % 100}%`, background: CONFETTI[i % CONFETTI.length],
              animationDelay: `${(i % 8) * 0.12}s`, animationDuration: `${1.8 + (i % 5) * 0.3}s`,
            }} />
          ))}
        </div>
      )}

      <div className="card rise space-y-1 overflow-hidden !p-0">
        <div className={`px-6 py-8 text-center text-white ${refunded ? "bg-gradient-to-br from-slate-600 to-slate-800" : "bg-gradient-to-br from-emerald-600 to-rose-500"}`}>
          <svg viewBox="0 0 52 52" className="mx-auto h-16 w-16" aria-hidden="true">
            <circle cx="26" cy="26" r="24" fill="none" stroke="#fff" strokeOpacity=".4" strokeWidth="3" />
            <path className="check-draw" d={refunded ? "M17 26h18" : "M15 27l8 8 15-17"} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <h1 className="mt-3 text-2xl font-extrabold">{refunded ? "Booking cancelled" : "Booking confirmed!"}</h1>
          <p className="mt-1 text-sm text-white/85">
            {refunded ? "Your money has been refunded." : "Payment received. The turf owner will approve your slot."}
          </p>
          <p className="mt-3 text-4xl font-extrabold">৳{b.amount}</p>
        </div>

        <div className="space-y-4 p-6">
          <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-2xl">{sport?.icon || "🏟️"}</span>
            <div className="min-w-0">
              <p className="truncate font-semibold">{b.turf?.name || "Turf"}</p>
              <p className="truncate text-sm text-gray-500">📍 {b.turf?.location}</p>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            <Row label="Date">{b.date}</Row>
            <Row label="Time">{fmtRange(b.hour)}</Row>
            {b.contactName && <Row label="Name">{b.contactName}</Row>}
            <Row label="Phone">{b.phone}</Row>
            {b.address && <Row label="Address">{b.address}</Row>}
            {card && <Row label="Paid with"><span className="capitalize">{card.brand}</span> •••• {card.last4}</Row>}
            <Row label="Payment"><span className="capitalize">{b.paymentStatus}</span></Row>
            <Row label="Booking ID"><span className="font-mono text-xs">{b._id.slice(-8).toUpperCase()}</span></Row>
          </div>

          {!refunded && (
            <ol className="flex items-center justify-between gap-1 pt-2 text-xs">
              {steps.map(([label, done], i) => (
                <li key={label} className="flex flex-1 flex-col items-center gap-1 text-center">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full font-bold ${done ? "bg-emerald-600 text-white" : "bg-gray-200 text-gray-500"}`}>{done ? "✓" : i + 1}</span>
                  <span className={done ? "font-medium text-emerald-700" : "text-gray-500"}>{label}</span>
                </li>
              ))}
            </ol>
          )}

          <div className="flex flex-wrap gap-2 pt-2 print:hidden">
            <Link href="/dashboard/bookings" className="btn flex-1">My bookings</Link>
            <button onClick={() => window.print()} className="btn-ghost flex-1">🖨️ Print receipt</button>
            <Link href="/#results" className="btn-ghost w-full">Book another turf</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <Suspense>
      <RequireAuth role="player">
        <Confirm />
      </RequireAuth>
    </Suspense>
  );
}
