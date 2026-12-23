"use client";
import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useMutation, useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useUser } from "@/lib/useUser";
import { SPORTS, fmtHour, fmtRange, periodOf, PERIOD_ICON } from "@/lib/sports";
import { Loading, ErrorText } from "@/components/States";
import { normalizePhone } from "@/lib/validate";
import TestCardDemo from "@/components/TestCardDemo";

const TZ = "Asia/Dhaka";
// আজ থেকে পরের ১৪ দিন
function nextDays(n = 14) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date(Date.now() + i * 86400000);
    return {
      value: d.toLocaleDateString("en-CA", { timeZone: TZ }),
      day: i === 0 ? "Today" : d.toLocaleDateString("en-US", { weekday: "short", timeZone: TZ }),
      date: d.toLocaleDateString("en-US", { day: "numeric", month: "short", timeZone: TZ }),
    };
  });
}

export default function TurfPage() {
  const { id } = useParams();
  const router = useRouter();
  const { data: user } = useUser();
  const days = nextDays();
  const [date, setDate] = useState(days[0].value);
  const [hour, setHour] = useState(null);
  const [name, setName] = useState(null); // null = account-এর নাম দেখাই
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [problem, setProblem] = useState("");

  const turf = useQuery({ queryKey: ["turf", id], queryFn: () => api(`/turfs/${id}`) });
  const slots = useQuery({
    queryKey: ["slots", id, date],
    queryFn: () => api(`/bookings/slots?turfId=${id}&date=${date}`),
    enabled: Boolean(date),
  });

  const book = useMutation({
    mutationFn: () => api("/bookings", { method: "POST", body: { turfId: id, date, hour, contactName: contactName.trim(), phone: normalizePhone(phone), address: address.trim() } }),
    onSuccess: ({ url }) => window.location.assign(url), // Stripe payment page
    onError: () => slots.refetch(),
  });

  const contactName = name ?? user?.name ?? "";

  if (turf.isLoading) return <Loading />;
  if (turf.error) return <ErrorText error={turf.error} />;
  const t = turf.data.turf;
  const sport = SPORTS[t.sport];
  const hours = Array.from({ length: t.closeHour - t.openHour }, (_, i) => t.openHour + i);
  const nowHour = Number(new Date().toLocaleString("en-GB", { hour: "2-digit", hour12: false, timeZone: TZ }));
  const isToday = date === days[0].value;
  const free = slots.data ? hours.filter((h) => !slots.data.bookedHours.includes(h) && !(isToday && h <= nowHour)).length : null;

  function submit(event) {
    event.preventDefault();
    if (!user) return router.push(`/login?next=/turfs/${id}`);
    // browser-এ আগেই যাচাই করি; server আবার যাচাই করে
    const message =
      contactName.trim().length < 2 ? "Enter your name"
      : !normalizePhone(phone) ? "Enter a valid mobile number, like 01712345678 or +4917660378672"
      : address.trim().length < 5 ? "Enter your address"
      : "";
    setProblem(message);
    if (!message) book.mutate();
  }

  return (
    <div className="space-y-4">
      <Link href="/" className="text-sm text-emerald-700 hover:underline">← Back to all turfs</Link>
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Details */}
        <div className="min-w-0 space-y-5 lg:col-span-3">
          <div className="overflow-hidden rounded-3xl">
            {t.imageUrl ? (
              <img src={t.imageUrl} alt={t.name} className="h-72 w-full object-cover sm:h-96" />
            ) : (
              <div className={`flex h-72 items-center justify-center bg-gradient-to-br text-8xl sm:h-96 ${sport.gradient}`}>{sport.icon}</div>
            )}
          </div>
          <div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800">{sport.icon} {sport.label}</span>
            <h1 className="mt-3 text-3xl font-extrabold">{t.name}</h1>
            <p className="mt-1 text-gray-600">📍 {t.location}</p>
          </div>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="card"><p className="text-xs text-gray-500">Price</p><p className="font-bold text-emerald-700">৳{t.pricePerHour}/hr</p></div>
            <div className="card"><p className="text-xs text-gray-500">Opens</p><p className="font-bold">{fmtHour(t.openHour)}</p></div>
            <div className="card"><p className="text-xs text-gray-500">Closes</p><p className="font-bold">{fmtHour(t.closeHour)}</p></div>
          </div>
          <div className="card">
            <h2 className="mb-1 font-semibold">About this turf</h2>
            <p className="whitespace-pre-line text-gray-700">{t.description || "No description added yet."}</p>
          </div>
        </div>

        {/* Booking panel */}
        <form onSubmit={submit} className="card h-fit min-w-0 space-y-4 lg:sticky lg:top-20 lg:col-span-2">
          <h2 className="text-xl font-bold">Book a slot</h2>

          <div>
            <p className="mb-2 text-sm font-medium text-gray-600">1. Choose a day</p>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {days.map((d) => (
                <button key={d.value} type="button" onClick={() => { setDate(d.value); setHour(null); }}
                  className={`min-w-16 rounded-xl border px-3 py-2 text-center text-sm transition ${date === d.value ? "border-emerald-700 bg-emerald-700 text-white" : "border-gray-300 bg-white hover:border-emerald-600"}`}>
                  <span className="block text-xs opacity-80">{d.day}</span>
                  <span className="block font-semibold">{d.date}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 flex items-center justify-between text-sm font-medium text-gray-600">
              <span>2. Pick an hour</span>
              {free !== null && <span className="text-xs text-emerald-700">{free} free</span>}
            </p>
            <ErrorText error={slots.error} />
            {slots.isLoading && <Loading />}
            {slots.data && (
              <div className="space-y-3">
                {["Morning", "Afternoon", "Evening", "Night"].map((period) => {
                  const list = hours.filter((h) => periodOf(h) === period);
                  if (list.length === 0) return null;
                  return (
                    <div key={period}>
                      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-gray-500">{PERIOD_ICON[period]} {period}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {list.map((h) => {
                          const taken = slots.data.bookedHours.includes(h);
                          const past = isToday && h <= nowHour;
                          const selected = hour === h;
                          return (
                            <button key={h} type="button" disabled={taken || past} onClick={() => setHour(h)}
                              aria-pressed={selected}
                              className={`relative rounded-xl border px-2 py-2.5 text-sm transition duration-200 ${
                                selected ? "pop scale-[1.03] border-emerald-700 bg-gradient-to-r from-emerald-600 to-amber-500 font-semibold text-white shadow-md shadow-orange-500/30"
                                : taken ? "cursor-not-allowed border-red-100 bg-red-50 text-red-300"
                                : past ? "cursor-not-allowed border-gray-200 bg-gray-100 text-gray-400"
                                : "border-gray-300 bg-white hover:-translate-y-0.5 hover:border-emerald-600 hover:bg-emerald-50 hover:shadow"}`}>
                              <span className={taken ? "line-through" : ""}>{fmtRange(h)}</span>
                              <span className="block text-[10px] font-normal opacity-80">
                                {selected ? "✓ Selected" : taken ? "Booked" : past ? "Passed" : `৳${t.pricePerHour}`}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <p className="mt-2 flex gap-4 text-xs text-gray-500">
              <span>⬜ Available</span><span>🟧 Selected</span><span>🟥 Booked</span><span>▫️ Passed</span>
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-600">3. Your details</p>
            <input className="input" required minLength={2} maxLength={60} autoComplete="name"
              placeholder="Full name" value={contactName} onChange={(e) => setName(e.target.value)} />
            <input className="input" required type="tel" inputMode="tel" autoComplete="tel"
              placeholder="Mobile (01712345678 or +49...)" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <textarea className="input" required rows={2} minLength={5} maxLength={200} autoComplete="street-address"
              placeholder="Address (area, road, house)" value={address} onChange={(e) => setAddress(e.target.value)} />
            <p className="text-xs text-gray-500">The turf owner sees these details to confirm your booking.</p>
          </div>

          <div className="rounded-xl bg-emerald-50 p-3 text-sm">
            <div className="flex justify-between"><span>Slot</span><span className="font-medium">{hour === null ? "Not selected" : `${date} · ${fmtRange(hour)}`}</span></div>
            <div className="mt-1 flex justify-between text-base font-bold text-emerald-800"><span>Total</span><span>৳{t.pricePerHour}</span></div>
          </div>

          <TestCardDemo />
          <ErrorText error={problem ? { message: problem } : book.error} />
          {user && user.role !== "player" ? (
            <p className="rounded-xl bg-gray-100 p-3 text-sm text-gray-600">Only player accounts can book. You are logged in as {user.role}.</p>
          ) : (
            <button className="btn w-full !py-3" disabled={hour === null || book.isPending || book.isSuccess}>
              {book.isPending || book.isSuccess ? "Opening payment..." : user ? "Book and pay securely" : "Login to book"}
            </button>
          )}
          {hour === null && <p className="text-center text-sm font-medium text-emerald-700">👆 Pick an hour above to continue</p>}
          <p className="text-center text-xs text-gray-500">🔒 Payment is processed by Stripe. Free cancellation with refund before approval.</p>
        </form>
      </div>
    </div>
  );
}
