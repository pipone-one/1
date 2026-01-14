import React, { useMemo, useState } from 'react';
import { Post, Profile } from '../types';
import clsx from 'clsx';
import { Heart, MessageCircle, MoreHorizontal, Calendar as CalendarIcon, CheckCircle2, FileText, Trash2, Edit2, LayoutGrid } from 'lucide-react';

interface ContentGridProps {
  posts: Post[];
  activeProfile: Profile;
  onCreatePost: () => void;
  onSelectPost: (postId: string) => void;
  onEditPost: (post: Post) => void;
  onDeletePost: (postId: string) => void;
  isLoaded: boolean;
}

export const ContentGrid: React.FC<ContentGridProps> = ({
  posts,
  activeProfile,
  onCreatePost,
  onSelectPost,
  onEditPost,
  onDeletePost,
  isLoaded,
}) => {
  const [viewMode, setViewMode] = useState<'grid' | 'calendar'>('grid');

  const sortedPosts = useMemo(() => {
    return [...posts].sort((a, b) => {
      const getPriority = (status?: string) => {
        if (status === 'scheduled') return 0;
        if (status === 'draft') return 1;
        return 2;
      };

      const priorityA = getPriority(a.status);
      const priorityB = getPriority(b.status);

      if (priorityA !== priorityB) return priorityA - priorityB;

      if (a.status === 'scheduled' && b.status === 'scheduled') {
        return (new Date(a.scheduledAt || 0).getTime()) - (new Date(b.scheduledAt || 0).getTime());
      }

      // Newest first for others
      return (b.createdAt || 0) - (a.createdAt || 0);
    });
  }, [posts]);

  const calendarData = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startWeekday = (firstDay.getDay() + 6) % 7;

    const cellsCount = startWeekday + daysInMonth;
    const weeks: Array<(number | null)[]> = [];
    const allCells: Array<number | null> = Array.from({ length: cellsCount }, (_, idx) =>
      idx < startWeekday ? null : idx - startWeekday + 1,
    );

    for (let i = 0; i < allCells.length; i += 7) {
      weeks.push(allCells.slice(i, i + 7));
    }

    const scheduledByDay: Record<number, Post[]> = {};
    posts.forEach((post) => {
      if (!post.scheduledAt) return;
      if (post.status !== 'scheduled') return;
      const date = new Date(post.scheduledAt);
      if (date.getFullYear() !== year || date.getMonth() !== month) return;
      const day = date.getDate();
      if (!scheduledByDay[day]) {
        scheduledByDay[day] = [];
      }
      scheduledByDay[day].push(post);
    });

    const monthName = now.toLocaleString(undefined, { month: 'long' });

    return { year, monthName, weeks, scheduledByDay };
  }, [posts]);

  return (
    <div className="flex-1 h-screen overflow-y-auto p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Feed</h2>
          <p className="text-gray-400">Manage {activeProfile.name}'s content</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-1">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={clsx(
                'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors',
                viewMode === 'grid' ? 'bg-vapor-pink text-white shadow-neon-pink' : 'text-gray-400',
              )}
            >
              <LayoutGrid size={14} />
              <span>Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('calendar')}
              className={clsx(
                'inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs transition-colors',
                viewMode === 'calendar' ? 'bg-vapor-cyan text-black shadow-neon-cyan' : 'text-gray-400',
              )}
            >
              <CalendarIcon size={14} />
              <span>Calendar</span>
            </button>
          </div>
          <button
            onClick={onCreatePost}
            className={clsx(
              'px-6 py-2 rounded-lg font-medium transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5',
              activeProfile.themeColor === 'pink'
                ? 'bg-vapor-pink text-white shadow-neon-pink'
                : activeProfile.themeColor === 'cyan'
                ? 'bg-vapor-cyan text-black shadow-neon-cyan'
                : 'bg-vapor-purple text-white shadow-neon-purple',
            )}
          >
            + Create Post
          </button>
        </div>
      </div>

      {!isLoaded ? (
        <div className="text-gray-500 text-sm">Loading posts…</div>
      ) : posts.length === 0 ? (
        <div className="text-gray-500 text-sm">No posts yet. Create your first draft.</div>
      ) : viewMode === 'grid' ? (
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {sortedPosts.map((post) => (
            <div
              key={post.id}
              className="break-inside-avoid relative group cursor-pointer"
              onClick={() => onSelectPost(post.id)}
            >
              <div className="bg-vapor-card rounded-2xl overflow-hidden border border-white/5 transition-all duration-300 hover:border-white/20 hover:transform hover:scale-[1.02]">
                <div className="relative aspect-auto">
                  {/* Edit Button */}
                  <button 
                    className="absolute top-2 left-9 z-10 p-1.5 bg-black/50 backdrop-blur-md rounded-md border border-white/20 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/20"
                    onClick={(e) => {
                      e.stopPropagation();
                      onEditPost(post);
                    }}
                  >
                    <Edit2 size={14} />
                  </button>

                  {/* Delete Button */}
                  <button 
                    className="absolute top-2 left-2 z-10 p-1.5 bg-black/50 backdrop-blur-md rounded-md border border-red-500/30 text-red-400 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/20"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (confirm('Are you sure you want to delete this post?')) {
                         onDeletePost(post.id);
                      }
                    }}
                  >
                    <Trash2 size={14} />
                  </button>

                  {/* Status Badge */}
                  <div className="absolute top-2 right-2 z-10">
                    {post.status === 'scheduled' && (
                      <div className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-2 py-1 rounded-md border border-vapor-yellow/50 text-vapor-yellow text-xs font-medium shadow-[0_0_10px_rgba(249,200,14,0.3)]">
                        <CalendarIcon size={12} />
                        <span>Scheduled</span>
                      </div>
                    )}
                    {post.status === 'draft' && (
                      <div className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-2 py-1 rounded-md border border-white/20 text-gray-300 text-xs font-medium">
                        <FileText size={12} />
                        <span>Draft</span>
                      </div>
                    )}
                    {post.status === 'published' && (
                      <div className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-2 py-1 rounded-md border border-green-500/50 text-green-400 text-xs font-medium shadow-[0_0_10px_rgba(74,222,128,0.3)]">
                        <CheckCircle2 size={12} />
                        <span>Posted</span>
                      </div>
                    )}
                  </div>

                  <img
                    src={post.imageUrl}
                    alt="Post"
                    className="w-full h-auto object-cover"
                  />
                  
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <div className="flex items-center text-white gap-1">
                      <Heart className="fill-white" size={20} />
                      <span className="font-bold">{post.likes}</span>
                    </div>
                    <div className="flex items-center text-white gap-1">
                      <MessageCircle className="fill-white" size={20} />
                      <span className="font-bold">12</span>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-vapor-card">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex gap-2">
                       {post.platforms?.instagram && (
                         <div className="w-5 h-5 rounded bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 flex items-center justify-center">
                           <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                         </div>
                       )}
                       {post.platforms?.threads && (
                         <div className="w-5 h-5 rounded bg-black border border-white/20 flex items-center justify-center">
                           <span className="text-[10px] font-bold text-white">@</span>
                         </div>
                       )}
                    </div>
                    <span className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">{post.date}</span>
                  </div>
                  <p className="text-sm text-gray-300 line-clamp-2 leading-relaxed">
                    {post.caption}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-vapor-card rounded-2xl border border-white/10 p-4 shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <div>
              <p className="text-xs uppercase tracking-widest text-gray-500">Calendar</p>
              <p className="text-sm text-white font-semibold">
                {calendarData.monthName} {calendarData.year}
              </p>
            </div>
            <div className="flex items-center gap-3 text-[10px] text-gray-400">
              <div className="flex items-center gap-1">
                <span
                  className={clsx(
                    'w-2 h-2 rounded-full',
                    activeProfile.themeColor === 'pink'
                      ? 'bg-vapor-pink shadow-neon-pink'
                      : activeProfile.themeColor === 'cyan'
                      ? 'bg-vapor-cyan shadow-neon-cyan'
                      : 'bg-vapor-purple shadow-neon-purple',
                  )}
                />
                <span>Scheduled</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-[10px] uppercase tracking-wide text-gray-500 mb-2">
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
            <span>Sun</span>
          </div>

          <div className="grid grid-cols-7 gap-1.5 text-xs">
            {calendarData.weeks.map((week, wi) =>
              week.map((day, di) => {
                const key = `${wi}-${di}`;
                if (!day) {
                  return <div key={key} className="h-16 rounded-xl border border-transparent" />;
                }
                const scheduled = calendarData.scheduledByDay[day] || [];
                return (
                  <button
                    key={key}
                    type="button"
                    className={clsx(
                      'h-16 w-full rounded-xl border text-left px-2 py-1 flex flex-col justify-between transition-colors',
                      scheduled.length > 0
                        ? 'border-white/20 bg-white/5 hover:bg-white/10'
                        : 'border-white/5 bg-white/0 hover:bg-white/5',
                    )}
                    onClick={() => {
                      const first = scheduled[0];
                      if (first) {
                        onSelectPost(first.id);
                      }
                    }}
                  >
                    <span className="text-[11px] text-gray-300">{day}</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {scheduled.slice(0, 3).map((p) => (
                        <span
                          key={p.id}
                          className={clsx(
                            'w-2 h-2 rounded-full',
                            activeProfile.themeColor === 'pink'
                              ? 'bg-vapor-pink shadow-neon-pink'
                              : activeProfile.themeColor === 'cyan'
                              ? 'bg-vapor-cyan shadow-neon-cyan'
                              : 'bg-vapor-purple shadow-neon-purple',
                          )}
                        />
                      ))}
                    </div>
                  </button>
                );
              }),
            )}
          </div>
        </div>
      )}
    </div>
  );
};
