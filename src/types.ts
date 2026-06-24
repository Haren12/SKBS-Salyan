export type PostCategory = "notice" | "event" | "news";

export interface NewsPost {
  id: string;
  title: string;
  titleNe: string;
  date: string;
  category: PostCategory;
  summary: string;
  summaryNe: string;
  content: string;
  contentNe: string;
  isCustom?: boolean;
}

export type GalleryCategory = "school" | "classroom" | "events" | "sports";

export interface GalleryImage {
  id: string;
  url: string;
  category: GalleryCategory;
  caption: string;
  captionNe: string;
}

export interface AdmissionApplication {
  id: string;
  studentName: string;
  grade: string;
  dob: string;
  gender: string;
  parentName: string;
  phone: string;
  email?: string;
  prevSchool?: string;
  address: string;
  message?: string;
  status: "pending" | "reviewed" | "approved";
  submittedAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: string;
}
