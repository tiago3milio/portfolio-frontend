export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface CreateContactMessageDTO {
  name: string;
  email: string;
  subject: string;
  message: string;
}
