export interface Video {
  id: number;
  title: string;
  description: string | null;
  category: string;
  thumbnail_url: string | null;
  video_url: string;
  embed_id: string | null;
  is_featured: number;
  view_count: number;
  created_at: string;
}

export interface Testimonial {
  id: number;
  client_name: string;
  client_avatar: string | null;
  content: string;
  rating: number;
  video_id: number | null;
  is_featured: number;
  created_at: string;
}

export interface Booking {
  id: number;
  client_name: string;
  client_email: string;
  client_phone: string | null;
  event_date: string;
  event_type: string;
  package_type: string;
  message: string | null;
  status: string;
  created_at: string;
}

export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  client_code: string;
  event_date: string | null;
  event_type: string | null;
  package_type: string | null;
  created_at: string;
}

export interface ClientUpload {
  id: number;
  client_id: number;
  file_name: string;
  file_type: string;
  file_url: string;
  uploaded_at: string;
}

export interface Setting {
  key: string;
  value: string;
}