import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteContactMessage,
  getContactMessages,
  markContactMessageRead,
} from "../api/contact";
import { getToken } from "../lib/auth";

export function useMessages() {
  return useQuery({
    queryKey: ["contact-messages"],
    queryFn: getContactMessages,
    enabled: !!getToken(),
    refetchInterval: 1000 * 60, // refresh every minute
  });
}

export function useMessageMutations() {
  const queryClient = useQueryClient();

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["contact-messages"] });
  };

  const toggleRead = useMutation({
    mutationFn: ({ id, read }: { id: string; read: boolean }) =>
      markContactMessageRead(id, read),
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: (id: string) => deleteContactMessage(id),
    onSuccess: invalidate,
  });

  return { toggleRead, remove };
}
