"use client";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import RequireAuth from "@/components/RequireAuth";
import { Loading, Empty, ErrorText } from "@/components/States";

function Users() {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useQuery({ queryKey: ["users"], queryFn: () => api("/admin/users") });
  const update = useMutation({
    mutationFn: ({ id, body }) => api(`/admin/users/${id}`, { method: "PATCH", body }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["users"] }),
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorText error={error} />;

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">Users</h1>
      <ErrorText error={update.error} />
      {data.users.length === 0 && <Empty text="No users" />}
      {data.users.map((u) => (
        <div key={u._id} className="card flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-semibold">{u.name} {u.isBlocked && <span className="text-red-600">(blocked)</span>}</p>
            <p className="text-sm text-gray-600">{u.email}</p>
          </div>
          <div className="flex items-center gap-2">
            <select className="input !w-auto" value={u.role} disabled={update.isPending}
              onChange={(e) => update.mutate({ id: u._id, body: { role: e.target.value } })}>
              <option value="player">player</option>
              <option value="owner">owner</option>
              <option value="admin">admin</option>
            </select>
            <button className="btn" disabled={update.isPending}
              onClick={() => update.mutate({ id: u._id, body: { isBlocked: !u.isBlocked } })}>
              {u.isBlocked ? "Unblock" : "Block"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <RequireAuth role="admin">
      <Users />
    </RequireAuth>
  );
}
