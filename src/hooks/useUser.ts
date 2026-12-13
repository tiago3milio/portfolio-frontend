import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getMe } from "../api/auth";
import { getToken } from "../lib/auth";
import {
  deleteUserAvatar,
  deleteUserCv,
  getPublicProfile,
  updateProfile,
  uploadUserAvatar,
  uploadUserCv,
} from "../api/user";
import type { UpdateProfileDTO } from "../app/schemas/user-schema";

export function useUser() {
  return useQuery({
    queryKey: ["me"],
    queryFn: getMe,
    enabled: !!getToken(),
    retry: false,
    staleTime: 1000 * 60 * 5,
  });
}

export function usePublicProfile() {
  return useQuery({
    queryKey: ["public-profile"],
    queryFn: getPublicProfile,
    retry: 1,
    staleTime: 1000 * 60 * 5,
  });
}

export function useProfileMutations() {
  const queryClient = useQueryClient();

  const invalidateProfile = () => {
    queryClient.invalidateQueries({ queryKey: ["me"] });
    queryClient.invalidateQueries({ queryKey: ["public-profile"] });
  };

  const uploadMutation = useMutation({
    mutationFn: ({ file }: { file: File }) => uploadUserAvatar(file),
    onSuccess: invalidateProfile,
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteUserAvatar(),
    onSuccess: invalidateProfile,
  });

  const uploadCvMutation = useMutation({
    mutationFn: ({ file }: { file: File }) => uploadUserCv(file),
    onSuccess: invalidateProfile,
  });

  const deleteCvMutation = useMutation({
    mutationFn: () => deleteUserCv(),
    onSuccess: invalidateProfile,
  });

  const updateProfileMutation = useMutation({
    mutationFn: (data: UpdateProfileDTO) => updateProfile(data),
    onSuccess: invalidateProfile,
  });

  return {
    uploadAvatar: uploadMutation.mutateAsync,
    deleteAvatar: deleteMutation.mutateAsync,
    uploadCv: uploadCvMutation.mutateAsync,
    deleteCv: deleteCvMutation.mutateAsync,
    isUploading: uploadMutation.isPending,
    isDeleting: deleteMutation.isPending,
    isUploadingCv: uploadCvMutation.isPending,
    isDeletingCv: deleteCvMutation.isPending,
    isPending: uploadMutation.isPending || deleteMutation.isPending,
    updateProfile: updateProfileMutation.mutateAsync,
    isUpdatingProfile: updateProfileMutation.isPending,
  };
}
