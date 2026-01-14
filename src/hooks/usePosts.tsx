import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { Post, PostStatus } from '../types';
import { posts as seedPosts } from '../data';

type PostsByProfile = Record<string, Post[]>;

export interface NewPostInput {
  imageDataUrl: string;
  caption: string;
  scheduledAt: string | null;
  platforms: {
    instagram: boolean;
    threads: boolean;
  };
}

interface PostsContextValue {
  postsByProfile: PostsByProfile;
  isLoaded: boolean;
  addPost: (profileId: string, input: NewPostInput) => string;
  updatePost: (profileId: string, postId: string, input: NewPostInput) => void;
  updatePostStatus: (profileId: string, postId: string, status: PostStatus) => void;
  deletePost: (profileId: string, postId: string) => void;
}

const STORAGE_KEY = 'instthre_posts_v1';

const PostsContext = createContext<PostsContextValue | undefined>(undefined);

function isChromeExtensionEnv() {
  return typeof chrome !== 'undefined' && !!chrome.storage?.local;
}

function hasWindow() {
  return typeof window !== 'undefined';
}

function getSeedPosts(): PostsByProfile {
  // Ensure seed posts have a default status
  const seeded: PostsByProfile = {};
  for (const [key, list] of Object.entries(seedPosts)) {
    seeded[key] = list.map(p => ({
      ...p,
      status: p.status || 'published', // Assume seed posts are already published
      platforms: { instagram: true, threads: false }
    }));
  }
  return seeded;
}

async function loadFromChromeStorage(): Promise<PostsByProfile | null> {
  return new Promise((resolve) => {
    try {
      chrome.storage.local.get(STORAGE_KEY, (result: any) => {
        const value = result?.[STORAGE_KEY];
        if (value && typeof value === 'object') {
          resolve(value as PostsByProfile);
        } else {
          resolve(null);
        }
      });
    } catch {
      resolve(null);
    }
  });
}

async function saveToChromeStorage(posts: PostsByProfile): Promise<void> {
  return new Promise((resolve) => {
    try {
      chrome.storage.local.set({ [STORAGE_KEY]: posts }, () => resolve());
    } catch {
      resolve();
    }
  });
}

function loadFromLocalStorage(): PostsByProfile | null {
  if (!hasWindow()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      return parsed as PostsByProfile;
    }
    return null;
  } catch {
    return null;
  }
}

function saveToLocalStorage(posts: PostsByProfile) {
  if (!hasWindow()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch {
    // ignore
  }
}

async function loadPosts(): Promise<PostsByProfile> {
  if (isChromeExtensionEnv()) {
    const stored = await loadFromChromeStorage();
    if (stored && Object.keys(stored).length > 0) {
      return stored;
    }
    return getSeedPosts();
  }

  const fromLocal = loadFromLocalStorage();
  if (fromLocal && Object.keys(fromLocal).length > 0) {
    return fromLocal;
  }

  return getSeedPosts();
}

async function persistPosts(posts: PostsByProfile) {
  if (isChromeExtensionEnv()) {
    await saveToChromeStorage(posts);
  } else {
    saveToLocalStorage(posts);
  }
}

export const PostsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [postsByProfile, setPostsByProfile] = useState<PostsByProfile>({});
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const initial = await loadPosts();
      if (cancelled) return;
      setPostsByProfile(initial);
      setIsLoaded(true);
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isLoaded) return;
    void persistPosts(postsByProfile);
  }, [postsByProfile, isLoaded]);

  const addPost = useCallback(
    (profileId: string, input: NewPostInput) => {
      const id = Date.now().toString();
      const createdAt = Date.now();

      setPostsByProfile((prev) => {
        const current = prev[profileId] ?? [];
        
        // Determine status: if scheduledAt is in future -> scheduled, else draft
        let status: PostStatus = 'draft';
        if (input.scheduledAt) {
          const scheduledTime = new Date(input.scheduledAt).getTime();
          if (scheduledTime > Date.now()) {
            status = 'scheduled';
          }
        }

        const nextPost: Post = {
          id,
          imageUrl: input.imageDataUrl,
          caption: input.caption,
          likes: 0,
          date: input.scheduledAt ? new Date(input.scheduledAt).toLocaleString() : 'Draft',
          createdAt,
          scheduledAt: input.scheduledAt,
          status,
          platforms: input.platforms,
        };

        return {
          ...prev,
          [profileId]: [nextPost, ...current],
        };
      });

      return id;
    },
    [],
  );

  const updatePost = useCallback(
    (profileId: string, postId: string, input: NewPostInput) => {
      setPostsByProfile((prev) => {
        const current = prev[profileId] ?? [];
        const updated = current.map(p => {
          if (p.id === postId) {
            let status: PostStatus = p.status;
            
            if (input.scheduledAt) {
              const scheduledTime = new Date(input.scheduledAt).getTime();
              if (scheduledTime > Date.now()) {
                status = 'scheduled';
              } else if (status === 'scheduled') {
                status = 'draft';
              }
            } else if (status === 'scheduled') {
               status = 'draft';
            }

            return {
              ...p,
              imageUrl: input.imageDataUrl,
              caption: input.caption,
              date: input.scheduledAt ? new Date(input.scheduledAt).toLocaleString() : (status === 'published' ? p.date : 'Draft'),
              scheduledAt: input.scheduledAt,
              status,
              platforms: input.platforms,
            };
          }
          return p;
        });

        return {
          ...prev,
          [profileId]: updated,
        };
      });
    },
    []
  );

  const updatePostStatus = useCallback((profileId: string, postId: string, status: PostStatus) => {
    setPostsByProfile((prev) => {
      const current = prev[profileId] ?? [];
      const updated = current.map(p => {
        if (p.id === postId) {
          const updates: Partial<Post> = { status };
          if (status === 'published') {
            updates.date = 'Just now';
          }
          return { ...p, ...updates };
        }
        return p;
      });
      return { ...prev, [profileId]: updated };
    });
  }, []);

  const deletePost = useCallback((profileId: string, postId: string) => {
    setPostsByProfile((prev) => {
      const current = prev[profileId] ?? [];
      const updated = current.filter(p => p.id !== postId);
      return { ...prev, [profileId]: updated };
    });
  }, []);

  const value: PostsContextValue = {
    postsByProfile,
    isLoaded,
    addPost,
    updatePost,
    updatePostStatus,
    deletePost,
  };

  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
};

export function usePosts() {
  const ctx = useContext(PostsContext);
  if (!ctx) {
    throw new Error('usePosts must be used within PostsProvider');
  }
  return ctx;
}
