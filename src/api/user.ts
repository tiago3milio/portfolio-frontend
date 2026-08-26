import type { UpdateProfileDTO } from "../app/schemas/user-schema";
import { api } from "./axios";

export async function uploadUserAvatar(file: File) {
  const formData = new FormData();

  formData.append("avatarUrl", file);
  const { data } = await api.patch(`/users/upload/avatar`, formData);
  return data;
}

export async function deleteUserAvatar() {
  const { data } = await api.delete(`/users/delete/avatar`);
  return data;
}

export async function updateProfile(formData: UpdateProfileDTO) {
  const { data } = await api.patch(`/users/me`, formData);

  return data;
}
