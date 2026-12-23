"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import RequireAuth from "@/components/RequireAuth";
import { Loading, Empty, ErrorText } from "@/components/States";

function Bookings() {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ["bookings"], queryFn: () => api("/bookings/mine") });
  const action = useMutation({
    mutationFn: ({ path, method }) => api(path, { method }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["bookings"] }),
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorText error={error} />;

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">My bookings</h1>
      <ErrorText error={action.error} />
      {data.bookings.length === 0 && <Empty text="No bookings yet" />}
      {data.bookings.map((b) => (
        <div key={b._id} className="card flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-semibold">{b.turf?.name || "Deleted turf"}</p>
            <p className="text-sm text-gray-600">{b.date} · {b.hour}:00 · ৳{b.amount}</p>
            {b.address && <p className="text-sm text-gray-600">📍 {b.address}</p>}
            <p className="text-sm">{b.status} · payment: {b.paymentStatus}</p>
          </div>
          {["Pending", "Paid"].includes(b.status) && (
            <button className="btn" disabled={action.isPending}
              onClick={() => confirm("Cancel this booking?") && action.mutate({ path: `/bookings/${b._id}/cancel`, method: "PATCH" })}>
              Cancel
            </button>
          )}
          {b.status === "Cancelled" && b.paymentStatus === "unpaid" && (
            <button className="btn" disabled={action.isPending}
              onClick={() => action.mutate({ path: `/bookings/${b._id}`, method: "DELETE" })}>
              Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <RequireAuth role="player">
      <Bookings />
    </RequireAuth>
  );
}
