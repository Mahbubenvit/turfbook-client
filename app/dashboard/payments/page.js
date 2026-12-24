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
const Pill = ({ style, children }) => <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${style}`}>{children}</span>;

function Payments() {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ["all-bookings"], queryFn: () => api("/bookings") });
  const cancel = useMutation({
    mutationFn: (id) => api(`/bookings/${id}/admin-cancel`, { method: "PATCH" }),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["all-bookings"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorText error={error} />;

  const canCancel = (b) => ["Pending", "Paid", "Approved"].includes(b.status) || (b.status === "Cancelled" && b.paymentStatus === "paid");
  const label = (b) => (b.status === "Cancelled" ? "Retry refund" : b.paymentStatus === "paid" ? "Cancel & refund" : "Cancel");
  const ask = (b) => {
    const msg = b.paymentStatus === "paid" && b.status !== "Cancelled"
      ? `Cancel this booking and refund ৳${b.amount} to ${b.player?.name}?`
      : b.status === "Cancelled" ? "Retry the refund?" : "Cancel this booking?";
    if (confirm(msg)) cancel.mutate(b._id);
  };
  const total = data.bookings.filter((b) => b.paymentStatus === "paid").reduce((sum, b) => sum + b.amount, 0);

  const Action = ({ b }) =>
    canCancel(b) ? (
      <button className="btn-ghost !border-red-300 !px-3 !py-1.5 !text-sm !text-red-600" disabled={cancel.isPending} onClick={() => ask(b)}>
        {label(b)}
      </button>
    ) : (
      <span className="text-xs text-gray-400">—</span>
    );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h1 className="text-2xl font-bold">All payments</h1>
        <p className="text-sm text-gray-600">{data.bookings.length} bookings · ৳{total} currently paid</p>
      </div>
      <ErrorText error={cancel.error} />
      {data.bookings.length === 0 && <Empty text="No payments yet" />}

      <div className="space-y-3 md:hidden">
        {data.bookings.map((b) => (
          <div key={b._id} className="card space-y-2 text-sm">
            <p className="font-semibold">{b.turf?.name || "Deleted turf"} · ৳{b.amount}</p>
            <p>{b.player?.name} · {b.date} {fmtRange(b.hour)}</p>
            <div className="flex flex-wrap gap-1.5"><Pill style={STATUS_STYLE[b.status]}>{b.status}</Pill><Pill style={PAYMENT_STYLE[b.paymentStatus]}>{b.paymentStatus}</Pill></div>
            <Action b={b} />
          </div>
        ))}
      </div>

      {data.bookings.length > 0 && (
        <div className="card hidden overflow-x-auto md:block">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-b"><th className="p-2">Player</th><th>Turf</th><th>Slot</th><th>Amount</th><th>Status</th><th>Payment</th><th></th></tr></thead>
            <tbody>
              {data.bookings.map((b) => (
                <tr key={b._id} className="border-b last:border-0">
                  <td className="p-2">{b.player?.name}<br /><span className="text-gray-500">{b.player?.email}</span></td>
                  <td>{b.turf?.name || "Deleted turf"}</td>
                  <td>{b.date}<br />{fmtRange(b.hour)}</td>
                  <td>৳{b.amount}</td>
                  <td><Pill style={STATUS_STYLE[b.status]}>{b.status}</Pill></td>
                  <td><Pill style={PAYMENT_STYLE[b.paymentStatus]}>{b.paymentStatus}</Pill></td>
                  <td className="p-2 text-right"><Action b={b} /></td>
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
