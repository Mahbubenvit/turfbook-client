"use client";
import { useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/api";
import { ErrorText } from "./States";

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const router = useRouter();
  const queryClient = useQueryClient();
  const next = useSearchParams().get("next");
  // শুধু নিজের site-এর path মানি, অন্য website-এ redirect করা যাবে না
  const target = next && /^\/(?![\/\\])/.test(next) ? next : "/dashboard";
  const startRole = useSearchParams().get("role") === "owner" ? "owner" : "player";
  const [form, setForm] = useState({ name: "", email: "", password: "", role: startRole });

  const auth = useMutation({
    mutationFn: ({ path, body }) => api(path, { method: "POST", body }),
    onSuccess: ({ user }) => {
      queryClient.setQueryData(["me"], user);
      router.replace(target);
    },
  });

  function submit(event) {
    event.preventDefault();
    const { name, email, password, role } = form;
    auth.mutate({
      path: `/auth/${mode}`,
      body: isRegister ? { name, email, password, role } : { email, password },
    });
  }

  function setupGoogle() {
    window.google.accounts.id.initialize({
      client_id: process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID,
      callback: ({ credential }) => auth.mutate({ path: "/auth/google", body: { credential } }),
    });
    window.google.accounts.id.renderButton(document.getElementById("google-button"), { theme: "outline" });
  }

  const field = (key, props) => (
    <input className="input" required value={form[key]}
      onChange={(e) => setForm({ ...form, [key]: e.target.value })} {...props} />
  );

  const [show, setShow] = useState(false);
  const roles = [["player", "⚽", "I want to play"], ["owner", "🏟️", "I own a turf"]];

  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-lg md:grid-cols-2">
      <div className="relative hidden bg-gradient-to-br from-navy-900 to-navy-800 p-8 text-white md:block">
        <div className="pointer-events-none absolute -bottom-16 -right-16 h-60 w-60 rounded-full bg-white/10 blur-2xl" />
        <p className="text-3xl font-extrabold">TurfBook</p>
        <p className="mt-2 text-emerald-50">Book football, cricket, basketball, tennis and badminton turfs by the hour.</p>
        <ul className="mt-8 space-y-4 text-sm">
          <li className="flex gap-3"><span>🔎</span>Search turfs by sport, area and price</li>
          <li className="flex gap-3"><span>📅</span>See free hours and book instantly</li>
          <li className="flex gap-3"><span>💳</span>Secure online payment with easy refunds</li>
          <li className="flex gap-3"><span>🏟️</span>Turf owners manage turfs and requests in one place</li>
        </ul>
      </div>

      <div className="space-y-4 p-6 sm:p-8">
        <div>
          <h1 className="text-2xl font-bold">{isRegister ? "Create your account" : "Welcome back"}</h1>
          <p className="text-sm text-gray-500">{isRegister ? "Join to book or list turfs." : "Login to manage your bookings."}</p>
        </div>

        <form onSubmit={submit} className="space-y-3">
          {isRegister && (
            <div className="grid grid-cols-2 gap-2">
              {roles.map(([value, icon, label]) => (
                <button key={value} type="button" onClick={() => setForm({ ...form, role: value })}
                  className={`rounded-xl border p-3 text-sm transition ${form.role === value ? "border-emerald-700 bg-emerald-50 font-semibold" : "border-gray-300 hover:border-emerald-600"}`}>
                  <span className="block text-2xl">{icon}</span>{label}
                </button>
              ))}
            </div>
          )}
          {isRegister && field("name", { placeholder: "Full name", minLength: 2, maxLength: 50, autoComplete: "name" })}
          {field("email", { type: "email", placeholder: "Email address", autoComplete: "email" })}
          <div className="relative">
            {field("password", { type: show ? "text" : "password", placeholder: isRegister ? "Password (min 8 characters)" : "Password",
              minLength: isRegister ? 8 : 1, maxLength: 72, autoComplete: isRegister ? "new-password" : "current-password" })}
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-gray-500 hover:text-gray-800">
              {show ? "Hide" : "Show"}
            </button>
          </div>
          <ErrorText error={auth.error} />
          <button className="btn w-full !py-3" disabled={auth.isPending}>
            {auth.isPending ? "Please wait..." : isRegister ? "Create account" : "Login"}
          </button>
        </form>

        {!isRegister && process.env.NEXT_PUBLIC_DEMO_LOGINS === "true" && (
          <div className="rounded-xl border border-dashed border-emerald-300 bg-emerald-50/60 p-3 text-sm">
            <p className="mb-2 font-medium text-emerald-800">Demo accounts</p>
            <button type="button" className="btn-ghost w-full !justify-between !py-2"
              onClick={() => setForm({ ...form, email: process.env.NEXT_PUBLIC_DEMO_OWNER_EMAIL || "", password: process.env.NEXT_PUBLIC_DEMO_OWNER_PASSWORD || "" })}>
              <span>🏟️ Turf owner</span><span className="text-xs text-gray-500">fill the form</span>
            </button>
            <button type="button" className="btn-ghost mt-2 w-full !justify-between !py-2"
              onClick={() => setForm({ ...form, email: process.env.NEXT_PUBLIC_DEMO_PLAYER_EMAIL || "", password: process.env.NEXT_PUBLIC_DEMO_PLAYER_PASSWORD || "" })}>
              <span>⚽ Player</span><span className="text-xs text-gray-500">fill the form</span>
            </button>
            <p className="mt-2 text-xs text-gray-500">Players book and pay; owners add turfs and approve bookings. Press Login after filling.</p>
          </div>
        )}

        <div className="flex items-center gap-3 text-xs text-gray-400"><span className="h-px flex-1 bg-gray-200" />OR<span className="h-px flex-1 bg-gray-200" /></div>
        <Script src="https://accounts.google.com/gsi/client" onReady={setupGoogle} />
        <div id="google-button" className="flex justify-center" />

        <p className="text-center text-sm">
          {isRegister ? "Already have an account? " : "New here? "}
          <Link className="font-medium text-emerald-700 underline"
            href={`${isRegister ? "/login" : "/register"}${next ? `?next=${encodeURIComponent(next)}` : ""}`}>
            {isRegister ? "Login" : "Create an account"}
          </Link>
        </p>
      </div>
    </div>
  );
}
