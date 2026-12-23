"use client";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { useUser } from "@/lib/useUser";
import { Loading, ErrorText } from "@/components/States";
import { StatCard, BarChart, StatusList } from "@/components/Stats";

const taka = (n) => `৳${n}`;

export default function Page() {
  const { data: user } = useUser();
  const { data, isLoading, error } = useQuery({ queryKey: ["stats"], queryFn: () => api("/stats") });

  if (isLoading) return <Loading />;
  if (error) return <ErrorText error={error} />;
  const t = data.totals;

  const cards = {
    player: [["Total bookings", t.bookings], ["Total spent", taka(t.spent)]],
    owner: [["My turfs", t.turfs], ["Bookings", t.bookings], ["Revenue", taka(t.revenue)]],
    admin: [["Users", t.users], ["Blocked users", t.blocked], ["Turfs", t.turfs], ["Bookings", t.bookings], ["Revenue", taka(t.revenue)]],
  }[data.role];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Welcome, {user.name}</h1>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {cards.map(([label, value]) => <StatCard key={label} label={label} value={value} />)}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <BarChart title="Bookings, last 7 days" data={data.daily} field="bookings" />
        {data.role !== "player" && <BarChart title="Revenue, last 7 days" data={data.daily} field="revenue" prefix="৳" />}
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <StatusList title="Bookings by status" counts={data.bookings} />
        {data.roles && <StatusList title="Users by role" counts={data.roles} />}
      </div>
    </div>
  );
}
