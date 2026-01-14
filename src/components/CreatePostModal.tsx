import React, { useCallback, useState, useEffect } from 'react';
import { X, UploadCloud, CalendarClock, Instagram, Hash } from 'lucide-react';
import clsx from 'clsx';
import type { NewPostInput } from '../hooks/usePosts';
import type { Profile, Post } from '../types';

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (input: NewPostInput) => void;
  activeProfile: Profile;
  initialPost?: Post | null;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  isOpen,
  onClose,
  onSave,
  activeProfile,
  initialPost,
}) => {
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [caption, setCaption] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');
  const [forInstagram, setForInstagram] = useState(true);
  const [forThreads, setForThreads] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isOpen && initialPost) {
      setImageDataUrl(initialPost.imageUrl);
      setCaption(initialPost.caption);
      setScheduledAt(initialPost.scheduledAt || '');
      setForInstagram(initialPost.platforms?.instagram ?? true);
      setForThreads(initialPost.platforms?.threads ?? true);
    } else if (isOpen && !initialPost) {
       // Reset if opening new
       resetState();
    }
  }, [isOpen, initialPost]);

  const resetState = () => {
    setImageDataUrl(null);
    setCaption('');
    setScheduledAt('');
    setForInstagram(true);
    setForThreads(true);
    setIsDragging(false);
    setError(null);
    setIsSaving(false);
  };

  const handleClose = () => {
    if (isSaving) return;
    resetState();
    onClose();
  };

  const fileToDataUrl = (file: File) =>
    new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (e) => reject(e);
      reader.readAsDataURL(file);
    });

  const handleFile = useCallback(async (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Можно загружать только изображения.');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError('Файл слишком большой (максимум ~5MB). Попробуйте уменьшить размер.');
      return;
    }
    setError(null);
    const dataUrl = await fileToDataUrl(file);
    setImageDataUrl(dataUrl);
  }, []);

  const handleDrop: React.DragEventHandler<HTMLDivElement> = async (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (!file) return;
    try {
      await handleFile(file);
    } catch {
      setError('Не удалось прочитать файл.');
    }
  };

  const handleDragOver: React.DragEventHandler<HTMLDivElement> = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave: React.DragEventHandler<HTMLDivElement> = (event) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
  };

  const handleFileInputChange: React.ChangeEventHandler<HTMLInputElement> = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      await handleFile(file);
    } catch {
      setError('Не удалось прочитать файл.');
    }
  };

  const handleSave = async () => {
    if (!forInstagram && !forThreads) {
      setError('Выберите хотя бы одну платформу (Instagram или Threads).');
      return;
    }
    if (forInstagram && !imageDataUrl) {
      setError('Для Instagram-поста нужно добавить изображение.');
      return;
    }
    setIsSaving(true);
    setError(null);

    const input: NewPostInput = {
      imageDataUrl: imageDataUrl || '',
      caption,
      scheduledAt: scheduledAt || null,
      platforms: {
        instagram: forInstagram,
        threads: forThreads,
      },
    };

    onSave(input);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md">
      <div className="absolute inset-0" onClick={handleClose} />
      <div className="relative w-full max-w-xl bg-vapor-surface border border-white/10 rounded-3xl shadow-2xl p-6 md:p-8">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-xl font-semibold">{initialPost ? 'Edit Post' : 'New Draft'}</h2>
            <p className="text-xs text-gray-400 mt-1">
              {activeProfile.name} · {activeProfile.handle}
            </p>
          </div>
          <button
            onClick={handleClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div
              className={clsx(
                'relative flex flex-col items-center justify-center border-2 border-dashed rounded-2xl p-4 cursor-pointer transition-colors',
                isDragging ? 'border-vapor-cyan bg-vapor-bg' : 'border-white/15 bg-vapor-bg/60',
              )}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
            >
              <input
                type="file"
                accept="image/*"
                className="absolute inset-0 opacity-0 cursor-pointer"
                onChange={handleFileInputChange}
              />
              <UploadCloud className="mb-2 text-vapor-cyan" />
              <p className="text-sm text-gray-200">Перетащи сюда изображение или нажми для выбора</p>
              <p className="text-[11px] text-gray-500 mt-1">JPEG, PNG · до 5MB</p>
              {imageDataUrl && (
                <div className="mt-4 w-full rounded-xl overflow-hidden border border-white/10">
                  <img src={imageDataUrl} className="w-full h-40 object-cover" />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs uppercase text-gray-400 tracking-wide mb-1 block">
                Caption
              </label>
              <textarea
                className="w-full h-24 rounded-xl bg-black/30 border border-white/10 text-sm text-white px-3 py-2 outline-none focus:border-vapor-cyan focus:shadow-neon-cyan resize-none"
                placeholder="Напиши подпись, добавь эмодзи ✨"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
              />
            </div>

            <div>
              <label className="text-xs uppercase text-gray-400 tracking-wide mb-1 block">
                Schedule
              </label>
              <div className="flex items-center gap-2 rounded-xl bg-black/30 border border-white/10 px-3 py-2 mb-2">
                <CalendarClock size={18} className="text-vapor-cyan" />
                <input
                  type="datetime-local"
                  className="bg-transparent text-xs text-gray-200 flex-1 outline-none"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                />
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const now = new Date();
                    now.setMinutes(now.getMinutes() + 60);
                    const iso = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
                      .toISOString()
                      .slice(0, 16);
                    setScheduledAt(iso);
                  }}
                  className="px-2.5 py-1 rounded-full text-[10px] font-medium border border-vapor-cyan/60 text-vapor-cyan bg-vapor-cyan/10 hover:bg-vapor-cyan/20 transition-colors"
                >
                  + 1 hour
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = new Date();
                    target.setDate(target.getDate() + 1);
                    target.setHours(10, 0, 0, 0);
                    const iso = new Date(target.getTime() - target.getTimezoneOffset() * 60000)
                      .toISOString()
                      .slice(0, 16);
                    setScheduledAt(iso);
                  }}
                  className="px-2.5 py-1 rounded-full text-[10px] font-medium border border-vapor-pink/60 text-vapor-pink bg-vapor-pink/10 hover:bg-vapor-pink/20 transition-colors"
                >
                  Tomorrow 10:00
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const now = new Date();
                    const day = now.getDay();
                    const daysToSaturday = (6 - day + 7) % 7 || 7;
                    const target = new Date();
                    target.setDate(target.getDate() + daysToSaturday);
                    target.setHours(11, 0, 0, 0);
                    const iso = new Date(target.getTime() - target.getTimezoneOffset() * 60000)
                      .toISOString()
                      .slice(0, 16);
                    setScheduledAt(iso);
                  }}
                  className="px-2.5 py-1 rounded-full text-[10px] font-medium border border-vapor-purple/60 text-vapor-purple bg-vapor-purple/10 hover:bg-vapor-purple/20 transition-colors"
                >
                  Weekend 11:00
                </button>
              </div>
            </div>

            <div>
              <label className="text-xs uppercase text-gray-400 tracking-wide mb-1 block">
                Platforms
              </label>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setForInstagram((v) => !v)}
                  className={clsx(
                    'flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all',
                    forInstagram
                      ? 'bg-vapor-pink/20 border-vapor-pink text-white shadow-neon-pink'
                      : 'bg-black/40 border-white/10 text-gray-400 hover:border-vapor-pink/60',
                  )}
                >
                  <Instagram size={16} />
                  Instagram
                </button>
                <button
                  type="button"
                  onClick={() => setForThreads((v) => !v)}
                  className={clsx(
                    'flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all',
                    forThreads
                      ? 'bg-vapor-cyan/20 border-vapor-cyan text-white shadow-neon-cyan'
                      : 'bg-black/40 border-white/10 text-gray-400 hover:border-vapor-cyan/60',
                  )}
                >
                  <Hash size={16} />
                  Threads
                </button>
              </div>
            </div>
          </div>
        </div>

        {error && <p className="text-xs text-red-400 mt-4">{error}</p>}

        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-2 rounded-lg text-xs font-medium text-gray-300 border border-white/10 hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className={clsx(
              'px-5 py-2 rounded-lg text-xs font-semibold text-white shadow-lg transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed',
              activeProfile.themeColor === 'pink'
                ? 'bg-vapor-pink shadow-neon-pink'
                : activeProfile.themeColor === 'cyan'
                ? 'bg-vapor-cyan text-black shadow-neon-cyan'
                : 'bg-vapor-purple shadow-neon-purple',
            )}
          >
            {isSaving ? 'Saving...' : initialPost ? 'Update Post' : 'Save Draft'}
          </button>
        </div>
      </div>
    </div>
  );
};
