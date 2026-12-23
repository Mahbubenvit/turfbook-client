"use client";
import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/api";
import RequireAuth from "@/components/RequireAuth";
import { Loading, Empty, ErrorText } from "@/components/States";

function Payments() {
  const { data, isLoading, error } = useQuery({ queryKey: ["all-bookings"], queryFn: () => api("/bookings") });
  if (isLoading) return <Loading />;
  if (error) return <ErrorText error={error} />;

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">All payments</h1>
      {data.bookings.length === 0 && <Empty text="No payments yet" />}
      <div className="space-y-3 md:hidden">
        {data.bookings.map((b) => (
          <div key={b._id} className="card text-sm">
            <p className="font-semibold">{b.turf?.name || "Deleted turf"} · ৳{b.amount}</p>
            <p>{b.player?.name} · {b.date} {b.hour}:00</p>
            <p>{b.status} · {b.paymentStatus}</p>
          </div>
        ))}
      </div>
      {data.bookings.length > 0 && (
        <div className="card hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b"><th className="p-2">Player</th><th>Turf</th><th>Slot</th><th>Amount</th><th>Status</th><th>Payment</th></tr></thead>
            <tbody>
              {data.bookings.map((b) => (
                <tr key={b._id} className="border-b last:border-0">
                  <td className="p-2">{b.player?.name}<br /><span className="text-gray-500">{b.player?.email}</span></td>
                  <td>{b.turf?.name || "Deleted turf"}</td>
                  <td>{b.date} {b.hour}:00</td>
                  <td>৳{b.amount}</td>
                  <td>{b.status}</td>
                  <td>{b.paymentStatus}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default function Page() {
  return (
    <RequireAuth role="admin">
      <Payments />
    </RequireAuth>
  );
}
