import type {
  ContactMessage,
  CreateContactMessageDTO,
} from "../types/contact";
import { api } from "./axios";

export async function sendContactMessage(
  payload: CreateContactMessageDTO,
): Promise<{ message: string }> {
  const { data } = await api.post<{ message: string }>("/contact", payload);
  return data;
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  const { data } = await api.get<ContactMessage[]>("/contact");
  return data;
}

export async function markContactMessageRead(
  id: string,
  read: boolean,
): Promise<ContactMessage> {
  const { data } = await api.patch<ContactMessage>(`/contact/${id}/read`, {
    read,
  });
  return data;
}

export async function deleteContactMessage(id: string): Promise<void> {
  await api.delete(`/contact/${id}`);
}
