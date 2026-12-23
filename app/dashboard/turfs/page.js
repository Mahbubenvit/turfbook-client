"use client";
import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { SPORTS } from "@/lib/sports";
import RequireAuth from "@/components/RequireAuth";
import { Loading, Empty, ErrorText } from "@/components/States";

const EMPTY = { name: "", location: "", sport: "football", players: 10, pricePerHour: "", openHour: 6, closeHour: 23, description: "", imageUrl: "" };

// browser-এ আগেই যাচাই করি; server আবার যাচাই করে
function check(f) {
  if (f.name.trim().length < 3) return "Name needs at least 3 characters";
  if (f.location.trim().length < 2) return "Location is required";
  if (!(Number(f.pricePerHour) > 0)) return "Price must be more than 0";
  if (!(Number(f.players) >= 1)) return "Players must be at least 1";
  if (Number(f.openHour) >= Number(f.closeHour)) return "Closing hour must be after opening hour";
  if (f.imageUrl && !f.imageUrl.startsWith("https://")) return "Image link must start with https://";
  return "";
}

function Form({ initial, onDone }) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState({ ...EMPTY, ...initial });
  const [problem, setProblem] = useState("");
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const save = useMutation({
    mutationFn: (body) => api(initial?._id ? `/turfs/${initial._id}` : "/turfs", { method: initial?._id ? "PATCH" : "POST", body }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-turfs"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      onDone();
    },
  });

  function submit(e) {
    e.preventDefault();
    const message = check(form);
    setProblem(message);
    if (message) return;
    save.mutate({
      name: form.name.trim(), location: form.location.trim(), sport: form.sport, players: Number(form.players),
      pricePerHour: Number(form.pricePerHour), openHour: Number(form.openHour), closeHour: Number(form.closeHour),
      description: form.description, imageUrl: form.imageUrl,
    });
  }

  return (
    <form onSubmit={submit} className="card grid gap-3 sm:grid-cols-2">
      <input className="input" placeholder="Name" value={form.name} onChange={set("name")} />
      <input className="input" placeholder="Location" value={form.location} onChange={set("location")} />
      <select className="input" value={form.sport} onChange={set("sport")}>
        {Object.entries(SPORTS).map(([key, v]) => <option key={key} value={key}>{v.label}</option>)}
      </select>
      <input className="input" type="number" min="1" max="100" placeholder="Players per game" value={form.players} onChange={set("players")} />
      <input className="input" type="number" min="1" placeholder="Price per hour (৳)" value={form.pricePerHour} onChange={set("pricePerHour")} />
      <input className="input" type="number" min="0" max="23" placeholder="Opens (hour)" value={form.openHour} onChange={set("openHour")} />
      <input className="input" type="number" min="1" max="24" placeholder="Closes (hour)" value={form.closeHour} onChange={set("closeHour")} />
      <input className="input sm:col-span-2" placeholder="Image link (https://, optional)" value={form.imageUrl} onChange={set("imageUrl")} />
      <textarea className="input sm:col-span-2" placeholder="Description (optional)" value={form.description} onChange={set("description")} />
      <div className="sm:col-span-2">
        <ErrorText error={problem ? { message: problem } : save.error} />
        <div className="flex gap-2">
          <button className="btn" disabled={save.isPending}>{save.isPending ? "Saving..." : "Save"}</button>
          <button type="button" className="btn !bg-gray-500" onClick={onDone}>Close</button>
        </div>
      </div>
    </form>
  );
}

function Turfs() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(null); // null = বন্ধ, {} = নতুন, turf = edit
  const { data, isLoading, error } = useQuery({ queryKey: ["my-turfs"], queryFn: () => api("/turfs/mine") });
  const remove = useMutation({
    mutationFn: (id) => api(`/turfs/${id}`, { method: "DELETE" }),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["my-turfs"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });

  if (isLoading) return <Loading />;
  if (error) return <ErrorText error={error} />;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My turfs</h1>
        <button className="btn" onClick={() => setEditing({})}>Add turf</button>
      </div>
      <ErrorText error={remove.error} />
      {editing && <Form key={editing._id || "new"} initial={editing} onDone={() => setEditing(null)} />}
      {data.turfs.length === 0 && <Empty text="You have no turfs yet" />}
      {data.turfs.map((t) => (
        <div key={t._id} className="card flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-semibold">{t.name}</p>
            <p className="text-sm text-gray-600">{t.location} · {t.sport} · ৳{t.pricePerHour}/hr · {t.openHour}:00-{t.closeHour}:00</p>
          </div>
          <div className="flex gap-2">
            <button className="btn" onClick={() => setEditing(t)}>Edit</button>
            <button className="btn !bg-red-600" disabled={remove.isPending}
              onClick={() => confirm("Delete this turf?") && remove.mutate(t._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Page() {
  return (
    <RequireAuth role="owner">
      <Turfs />
    </RequireAuth>
  );
}
