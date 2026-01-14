export type ThemeColor = 'pink' | 'cyan' | 'purple';

export interface Profile {
  id: string;
  name: string;
  avatar: string;
  themeColor: ThemeColor;
  bio: string;
  handle: string;
}

export type PostStatus = 'draft' | 'scheduled' | 'published';

export interface Post {
  id: string;
  imageUrl: string;
  caption: string;
  likes: number;
  date: string;
  createdAt?: number;
  scheduledAt?: string | null;
  status?: PostStatus;
  platforms?: {
    instagram: boolean;
    threads: boolean;
  };
}
