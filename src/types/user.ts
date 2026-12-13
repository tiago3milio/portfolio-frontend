export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  avatarUrl: string | null;
  headline: string | null;
  bio: string | null;
  about: string | null;
  availabilityActive: boolean;
  availabilityLabel: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  contactEmail: string | null;
  phone: string | null;
  location: string | null;
  cvUrl: string | null;
  techStack: string[];
  createdAt: string;
  updatedAt: string;
}

export interface PublicProfile {
  name: string;
  avatarUrl: string | null;
  headline: string | null;
  bio: string | null;
  about: string | null;
  availabilityActive: boolean;
  availabilityLabel: string | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  contactEmail: string | null;
  phone: string | null;
  location: string | null;
  cvUrl: string | null;
  techStack: string[];
}
