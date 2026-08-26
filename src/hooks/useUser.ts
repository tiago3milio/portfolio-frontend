import { useQuery } from "@tanstack/react-query";
import { getMe} from "../api/auth";
import { getToken } from "../lib/auth";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { uploadUserAvatar, deleteUserAvatar, updateProfile } from "../api/user";
import type {UpdateProfileDTO } from "../app/schemas/user-schema";

export function useUser() {
  return useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    enabled: !!getToken(),
    retry: false,
    staleTime: 1000 * 60 * 5, // 5 minutos
  });
}

export function useProfileMutations() {
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: ({ file }: { file: File }) => uploadUserAvatar(file),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteUserAvatar(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: (data: UpdateProfileDTO) => updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },
  });

  return {
    uploadAvatar: uploadMutation.mutateAsync,
    deleteAvatar: deleteMutation.mutateAsync,
    isUploading: uploadMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isPending: uploadMutation.isPending || deleteMutation.isPending,
    updateProfile: updateProfileMutation.mutateAsync,
    isUpdatingProfile: updateProfileMutation.isPending,
  };
}