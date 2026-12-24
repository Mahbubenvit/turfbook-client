"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { fmtRange } from "@/lib/sports";
import RequireAuth from "@/components/RequireAuth";
import { Loading, Empty, ErrorText } from "@/components/States";

const STATUS_STYLE = {
  Pending: "bg-amber-100 text-amber-800",
  Paid: "bg-sky-100 text-sky-800",
  Approved: "bg-emerald-100 text-emerald-800",
  Completed: "bg-green-100 text-green-800",
  Cancelled: "bg-gray-200 text-gray-700",
};
const PAYMENT_STYLE = {
  unpaid: "bg-gray-100 text-gray-600",
  paid: "bg-green-100 text-green-800",
  refunded: "bg-violet-100 text-violet-800",
};

function Bookings() {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ["bookings"], queryFn: () => api("/bookings/mine") });
  const action = useMutation({
    mutationFn: ({ path, method }) => api(path, { method }),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorText error={error} />;

  const cancel = (b) => {
    const msg = b.paymentStatus === "paid"
      ? `Cancel this booking? ৳${b.amount} will be refunded to your card.`
      : "Cancel this booking?";
    if (confirm(msg)) action.mutate({ path: `/bookings/${b._id}/cancel`, method: "PATCH" });
  };

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">My bookings</h1>
      <ErrorText error={action.error} />
      {data.bookings.length === 0 && <Empty text="No bookings yet" hint="Book a turf and it will show up here." />}
      {data.bookings.map((b) => {
        const canCancel = ["Pending", "Paid", "Approved"].includes(b.status);
        const refundPending = b.status === "Cancelled" && b.paymentStatus === "paid"; // refund আটকে গেলে আবার চেষ্টা
        return (
          <div key={b._id} className="card space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="font-semibold">{b.turf?.name || "Deleted turf"}</p>
                <p className="text-sm text-gray-600">{b.date} · {fmtRange(b.hour)} · ৳{b.amount}</p>
                {b.address && <p className="text-sm text-gray-500">📍 {b.address}</p>}
              </div>
              <div className="flex flex-wrap gap-1.5 text-xs font-medium">
                <span className={`rounded-full px-2.5 py-1 ${STATUS_STYLE[b.status]}`}>{b.status}</span>
                <span className={`rounded-full px-2.5 py-1 ${PAYMENT_STYLE[b.paymentStatus]}`}>
                  {b.paymentStatus === "refunded" ? `Refunded ৳${b.amount}` : `Payment: ${b.paymentStatus}`}
                </span>
              </div>
            </div>

            {b.status === "Approved" && <p className="rounded-lg bg-emerald-50 p-2 text-sm text-emerald-800">✅ The owner approved your slot. You can still cancel for a full refund before it starts.</p>}
            {b.paymentStatus === "refunded" && <p className="rounded-lg bg-violet-50 p-2 text-sm text-violet-800">↩️ ৳{b.amount} was refunded to your original card. Banks usually show it within 5-10 days.</p>}
            {refundPending && <p className="rounded-lg bg-amber-50 p-2 text-sm text-amber-800">⏳ This booking is cancelled but the refund has not gone through yet. Press the button to retry.</p>}

            <div className="flex flex-wrap gap-2">
              {canCancel && (
                <button className="btn-ghost !border-red-300 !text-red-600" disabled={action.isPending} onClick={() => cancel(b)}>
                  {b.paymentStatus === "paid" ? "Cancel & refund" : "Cancel"}
                </button>
              )}
              {refundPending && (
                <button className="btn" disabled={action.isPending}
                  onClick={() => action.mutate({ path: `/bookings/${b._id}/cancel`, method: "PATCH" })}>
                  Retry refund
                </button>
              )}
              {b.status === "Cancelled" && b.paymentStatus === "unpaid" && (
                <button className="btn-ghost" disabled={action.isPending}
                  onClick={() => action.mutate({ path: `/bookings/${b._id}`, method: "DELETE" })}>
                  Delete
                </button>
              )}
            </div>
          </div>
        );
      })}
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
