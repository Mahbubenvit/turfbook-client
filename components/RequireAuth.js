"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useUser } from "@/lib/useUser";
import { Loading, ErrorText } from "./States";

// Private route: login না থাকলে login page-এ পাঠায়, পরে এখানেই ফিরিয়ে আনে
export default function RequireAuth({ role, children }) {
  const { data: user, isLoading, error } = useUser();
  const router = useRouter();
  const path = usePathname();

  useEffect(() => {
    if (user === null) {
      const next = path + window.location.search;
      router.replace(`/login?next=${encodeURIComponent(next)}`);
    }
  }, [user, path, router]);

  if (error) return <ErrorText error={error} />;
  if (isLoading || !user) return <Loading />;
  if (role && user.role !== role) return <ErrorText error={{ message: "You cannot view this page" }} />;
  return children;
}
