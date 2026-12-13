import type { UpdateProfileDTO } from "../app/schemas/user-schema";
import type { PublicProfile, User } from "../types/user";
import { api } from "./axios";

export async function getPublicProfile(): Promise<PublicProfile> {
  const { data } = await api.get<PublicProfile>("/users/public");
  return data;
}

export async function uploadUserAvatar(file: File): Promise<User> {
  const formData = new FormData();
  formData.append("avatarUrl", file);
  const { data } = await api.patch<User>(`/users/upload/avatar`, formData);
  return data;
}

export async function deleteUserAvatar(): Promise<void> {
  await api.delete(`/users/delete/avatar`);
}

export async function uploadUserCv(file: File): Promise<User> {
  const formData = new FormData();
  formData.append("cv", file);
  const { data } = await api.patch<User>(`/users/upload/cv`, formData);
  return data;
}

export async function deleteUserCv(): Promise<void> {
  await api.delete(`/users/delete/cv`);
}

export async function updateProfile(formData: UpdateProfileDTO): Promise<User> {
  const { data } = await api.patch<User>(`/users/me`, formData);
  return data;
}

export function resolveCvUrl(
  cvUrl?: string | null,
  options?: { download?: boolean; cacheKey?: string },
): string | null {
  if (!cvUrl) return null;

  if (cvUrl.includes("res.cloudinary.com")) {
    const base = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
    const params = new URLSearchParams();
    if (options?.download) params.set("download", "1");
    if (options?.cacheKey) params.set("v", options.cacheKey);
    const query = params.toString();
    return `${base}/users/public/cv${query ? `?${query}` : ""}`;
  }

  return cvUrl;
}
