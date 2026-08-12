import { useQuery } from "@tanstack/react-query";
import { getMe } from "../api/auth";

export function useAuth() {
  return useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}