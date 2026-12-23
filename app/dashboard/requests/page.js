"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import RequireAuth from "@/components/RequireAuth";
import { Loading, Empty, ErrorText } from "@/components/States";

// কোন status-এ owner কোন কাজ করতে পারে (server-এর rule-এর মতোই)
const ACTIONS = { Paid: ["Approved", "Cancelled"], Approved: ["Completed", "Cancelled"] };

function Requests() {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ["owner-bookings"], queryFn: () => api("/bookings/owner") });
  const change = useMutation({
    mutationFn: ({ id, status }) => api(`/bookings/${id}/status`, { method: "PATCH", body: { status } }),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["owner-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorText error={error} />;

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">Booking requests</h1>
      <ErrorText error={change.error} />
      {data.bookings.length === 0 && <Empty text="No bookings for your turfs yet" />}
      {data.bookings.map((b) => (
        <div key={b._id} className="card flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-semibold">{b.turf?.name}</p>
            <p className="text-sm text-gray-600">{b.date} · {b.hour}:00 · ৳{b.amount}</p>
            <p className="text-sm">👤 {b.contactName || b.player?.name} · 📞 <a className="underline" href={`tel:${b.phone}`}>{b.phone}</a></p>
            {b.address && <p className="text-sm text-gray-600">📍 {b.address}</p>}
            <p className="text-sm">{b.status} · payment: {b.paymentStatus}</p>
          </div>
          <div className="flex gap-2">
            {(ACTIONS[b.status] || []).map((status) => (
              <button key={status} className="btn" disabled={change.isPending}
                onClick={() => (status !== "Cancelled" || confirm("Cancel and refund this booking?")) && change.mutate({ id: b._id, status })}>
                {status === "Cancelled" ? "Cancel" : status === "Approved" ? "Approve" : "Complete"}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <RequireAuth role="owner">
      <Requests />
    </RequireAuth>
  );
}
