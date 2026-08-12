import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api/auth";
import { getToken } from "../lib/auth";

export function useUser() {
  return useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    enabled: !!getToken(),
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}