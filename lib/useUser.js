import { useQuery } from "@tanstack/react-query";
import { api } from "./api";

// কে login করে আছে
export function useUser() {
  return useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      try {
        return (await api("/auth/me")).user;
      } catch (error) {
        if (error.status === 401 || error.status === 403) return null;
        throw error;
      }
    },
  });
}
