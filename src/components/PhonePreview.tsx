import React, { useState, useEffect } from 'react';
import { Post, Profile } from '../types';
import clsx from 'clsx';
import {
  Battery,
  Signal,
  Wifi,
  ChevronLeft,
  MoreHorizontal,
  Heart,
  MessageCircle,
  Send,
  Bookmark,
  Instagram,
  Hash,
  Home,
  Search,
  PlusSquare,
  Film,
  User,
  Bell,
  Mail,
  LayoutGrid,
  Calendar,
  FileText,
  Copy,
} from 'lucide-react';

interface PhonePreviewProps {
  activeProfile: Profile;
  post: Post | null;
  allPosts?: Post[];
  onPublishNow?: (postId: string) => void;
}

export const PhonePreview: React.FC<PhonePreviewProps> = ({ activeProfile, post, allPosts = [], onPublishNow }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [activeTab, setActiveTab] = useState('home');
  const [previewMode, setPreviewMode] = useState<'instagram' | 'threads'>('instagram');
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (activeTab === 'home' && previewMode === 'instagram') {
      setIsLiked(false);
      setIsSaved(false);
      setLikesCount(post?.likes || 0);
    }
  }, [post?.id, post?.likes, activeTab, previewMode]);

  const toggleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleCopyCaption = async (caption?: string) => {
    if (!caption) return;
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(caption);
      }
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1400);
    } catch {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 1400);
    }
  };

  const renderContent = () => {
    if (activeTab === 'profile') {
      return (
        <div className="pb-20">
          <div className="px-4 py-6 flex flex-col items-center border-b border-gray-100">
             <div className="w-20 h-20 rounded-full p-[2px] bg-gradient-to-tr from-yellow-400 to-purple-600 mb-3">
               <img src={activeProfile.avatar} className="w-full h-full rounded-full border-2 border-white object-cover" />
             </div>
             <h3 className="font-bold text-lg">{activeProfile.name}</h3>
             <p className="text-sm text-gray-500 mb-4">{activeProfile.handle}</p>
             <div className="flex gap-8 text-center mb-6">
                <div><div className="font-bold">{(allPosts.length + 124).toLocaleString()}</div><div className="text-xs text-gray-500">Posts</div></div>
                <div><div className="font-bold">12.5K</div><div className="text-xs text-gray-500">Followers</div></div>
                <div><div className="font-bold">843</div><div className="text-xs text-gray-500">Following</div></div>
             </div>
             <div className="flex gap-2 w-full px-4">
                <button className="flex-1 bg-gray-100 py-1.5 rounded-lg text-sm font-semibold">Edit Profile</button>
                <button className="flex-1 bg-gray-100 py-1.5 rounded-lg text-sm font-semibold">Share Profile</button>
             </div>
          </div>
          
          <div className="flex border-b border-gray-100">
             <div className="flex-1 flex justify-center py-2 border-b-2 border-black"><LayoutGrid size={24} /></div>
             <div className="flex-1 flex justify-center py-2 text-gray-400"><Film size={24} /></div>
             <div className="flex-1 flex justify-center py-2 text-gray-400"><User size={24} /></div>
          </div>

          <div className="grid grid-cols-3 gap-0.5">
             {allPosts.map(p => (
               <div key={p.id} className="aspect-square bg-gray-100 relative">
                 <img src={p.imageUrl} className="w-full h-full object-cover" />
                 {p.status !== 'published' && (
                    <div className="absolute inset-0 bg-white/50 flex items-center justify-center">
                       {p.status === 'scheduled' ? <Calendar size={16} className="text-black" /> : <FileText size={16} className="text-black" />}
                    </div>
                 )}
               </div>
             ))}
             {/* Fillers */}
             {[1,2,3,4,5,6].map(i => (
                <div key={i} className="aspect-square bg-gray-200"></div>
             ))}
          </div>
        </div>
      );
    }

    if (activeTab === 'search' || activeTab === 'reels' || activeTab === 'create') {
       return (
         <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center pb-20">
            {activeTab === 'search' && <Search size={48} className="mb-4 opacity-50" />}
            {activeTab === 'reels' && <Film size={48} className="mb-4 opacity-50" />}
            {activeTab === 'create' && <PlusSquare size={48} className="mb-4 opacity-50" />}
            <p className="font-medium">This section is under construction</p>
         </div>
       );
    }

    return post ? (
      <div className="pb-20">
         <div className="flex items-center gap-2 p-3">
            <div className={clsx(
              "w-8 h-8 rounded-full p-[2px] cursor-pointer",
              activeProfile.themeColor === 'pink' ? "bg-gradient-to-tr from-yellow-400 to-pink-600" :
              activeProfile.themeColor === 'cyan' ? "bg-gradient-to-tr from-green-400 to-cyan-600" :
              "bg-gradient-to-tr from-blue-400 to-purple-600"
            )}>
               <img
                 src={activeProfile.avatar}
                 className="w-full h-full rounded-full border-2 border-white object-cover"
               />
            </div>
            <span className="font-semibold text-sm cursor-pointer hover:underline">{activeProfile.name}</span>
            <MoreHorizontal size={16} className="ml-auto text-gray-500 cursor-pointer" />
         </div>

         <div className="w-full aspect-square bg-gray-100 relative group" onDoubleClick={toggleLike}>
           <img src={post.imageUrl} className="w-full h-full object-cover" />
           {/* Heart Animation on double click could be added here */}
           <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300 ${isLiked ? 'opacity-0' : 'opacity-0'}`}>
             <Heart size={80} className="fill-white text-white drop-shadow-lg" />
           </div>
         </div>

         <div className="p-3">
            <div className="flex justify-between mb-2">
               <div className="flex gap-3 text-black">
                 <Heart 
                   size={24} 
                   className={clsx("cursor-pointer transition-transform active:scale-90", isLiked ? "fill-red-500 text-red-500" : "")} 
                   onClick={toggleLike}
                 />
                 <MessageCircle size={24} className="cursor-pointer hover:text-gray-600" />
                 <Send size={24} className="cursor-pointer hover:text-gray-600" />
               </div>
               <Bookmark 
                 size={24} 
                 className={clsx("cursor-pointer transition-transform active:scale-90", isSaved ? "fill-black text-black" : "")} 
                 onClick={() => setIsSaved(!isSaved)}
               />
            </div>
            <div className="flex items-center justify-between mb-1">
              <p className="font-semibold text-sm cursor-pointer">{likesCount.toLocaleString()} likes</p>
              {(post.platforms?.instagram || post.platforms?.threads) && (
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  {post.platforms?.instagram && <Instagram size={14} />}
                  {post.platforms?.threads && <Hash size={14} />}
                </div>
              )}
            </div>
            <div className="flex items-start gap-2">
              <p className="text-sm flex-1">
                 <span className="font-semibold mr-2 cursor-pointer">{activeProfile.name}</span>
                 {post.caption}
              </p>
              {post.caption && (
                <button
                  type="button"
                  onClick={() => handleCopyCaption(post.caption)}
                  className="ml-1 p-1 rounded-full text-gray-500 hover:text-black hover:bg-gray-100 transition-colors"
                >
                  <Copy size={16} />
                </button>
              )}
            </div>
            <p className="text-[10px] text-gray-400 mt-1 uppercase cursor-pointer hover:underline">{post.date}</p>
         </div>

         {/* Publish Action for Drafts/Scheduled */}
         {post.status !== 'published' && onPublishNow && (
           <div className="px-4 mt-4">
             <button 
               onClick={() => onPublishNow(post.id)}
               className={clsx(
                 "w-full py-3 rounded-xl font-bold text-white shadow-lg transition-all active:scale-95",
                 activeProfile.themeColor === 'pink' ? "bg-vapor-pink shadow-neon-pink" :
                 activeProfile.themeColor === 'cyan' ? "bg-vapor-cyan text-black shadow-neon-cyan" :
                 "bg-vapor-purple shadow-neon-purple"
               )}
             >
               Publish Now
             </button>
             <p className="text-center text-[10px] text-gray-400 mt-2">
               This will mark the post as published
             </p>
           </div>
         )}
      </div>
    ) : (
      <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center pb-20">
         <p>No posts selected</p>
      </div>
    );
  };

  const renderThreadsContent = () => {
    if (!post) {
      return (
        <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8 text-center pb-20">
          <p>No posts selected</p>
        </div>
      );
    }

    const hasImage = !!post.imageUrl && post.imageUrl.trim().length > 0;
    const isTextOnly = !hasImage;

    return (
      <div className="h-full flex flex-col pb-6">
        <div className="px-4 py-3 border-b border-white/10 flex items-center gap-2">
          <div className="w-8 h-8 rounded-full overflow-hidden">
            <img src={activeProfile.avatar} className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold">{activeProfile.name}</span>
            <span className="text-xs text-gray-400">{activeProfile.handle}</span>
          </div>
          <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
            Threads
          </span>
        </div>

        <div className="px-4 py-4 flex-1 flex flex-col gap-4">
          <div className={clsx("text-sm leading-relaxed whitespace-pre-wrap", isTextOnly ? "text-xl leading-snug" : "text-base")}>
            {post.caption || 'No caption yet'}
          </div>

          {hasImage && (
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-gray-900">
              <img src={post.imageUrl} className="w-full h-auto object-cover" />
            </div>
          )}

          <div className="flex items-center justify-between text-xs text-gray-400 mt-2">
            <div className="flex items-center gap-4">
              <Heart
                size={20}
                className={clsx("cursor-pointer transition-transform active:scale-90", isLiked ? "fill-white text-white" : "")}
                onClick={toggleLike}
              />
              <MessageCircle size={20} className="cursor-pointer" />
              <Send size={20} className="cursor-pointer" />
            </div>
            <button
              type="button"
              onClick={() => handleCopyCaption(post.caption)}
              className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-wide"
            >
              <Copy size={14} />
              <span>Copy</span>
            </button>
          </div>

          <p className="text-[10px] text-gray-500 uppercase mt-1">{post.date}</p>

          {post.status !== 'published' && onPublishNow && (
            <div className="mt-auto pt-2">
              <button
                onClick={() => onPublishNow(post.id)}
                className={clsx(
                  "w-full py-3 rounded-xl font-bold text-xs shadow-lg transition-all active:scale-95",
                  activeProfile.themeColor === 'pink'
                    ? "bg-vapor-pink text-white shadow-neon-pink"
                    : activeProfile.themeColor === 'cyan'
                    ? "bg-vapor-cyan text-black shadow-neon-cyan"
                    : "bg-vapor-purple text-white shadow-neon-purple"
                )}
              >
                Publish Now
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="w-[400px] h-screen bg-vapor-surface border-l border-white/10 p-8 flex flex-col items-center justify-center hidden xl:flex shrink-0">
      <div className="w-full max-w-[320px] mb-4 flex justify-between items-center">
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Preview</h2>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-1 text-[10px] uppercase tracking-wide">
            <button
              type="button"
              onClick={() => setPreviewMode('instagram')}
              className={clsx(
                "px-2 py-0.5 rounded-full transition-colors",
                previewMode === 'instagram'
                  ? "bg-vapor-pink text-white shadow-neon-pink"
                  : "text-gray-400"
              )}
            >
              Instagram
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('threads')}
              className={clsx(
                "px-2 py-0.5 rounded-full transition-colors",
                previewMode === 'threads'
                  ? "bg-vapor-cyan text-black shadow-neon-cyan"
                  : "text-gray-400"
              )}
            >
              Threads
            </button>
          </div>
          <div className="flex gap-2">
            <div className="w-2 h-2 rounded-full bg-white/20"></div>
            <div className="w-2 h-2 rounded-full bg-white/20"></div>
          </div>
        </div>
      </div>

      {/* iPhone Frame */}
      <div className="relative w-[300px] h-[600px] bg-black rounded-[40px] shadow-2xl border-[8px] border-[#2a2a2a] overflow-hidden">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[25px] bg-[#2a2a2a] rounded-b-[20px] z-20"></div>
        
        <div
          className={clsx(
            "w-full h-full overflow-y-auto pt-8 pb-4 relative scrollbar-hide",
            previewMode === 'instagram' ? "bg-white text-black" : "bg-black text-white"
          )}
        >
           {/* Status Bar */}
           <div className="flex justify-between items-center px-6 mb-2">
              <span className="text-xs font-bold">9:41</span>
              <div className="flex gap-1.5 text-black">
                 <Signal size={12} fill="black" />
                 <Wifi size={12} />
                 <Battery size={12} fill="black" />
              </div>
           </div>

           {previewMode === 'instagram' ? (
             <>
               {activeTab === 'home' && (
                 <div className="flex justify-between items-center px-4 py-2 border-b border-gray-100 sticky top-0 bg-white z-10">
                    <div className="flex items-center gap-1">
                       <span className="font-bold text-lg font-serif italic">Instagram</span>
                       <span className="text-red-500 text-[6px] relative -top-2">●</span>
                    </div>
                    <div className="flex gap-4 text-black">
                       <Heart size={24} className="hover:text-gray-600 cursor-pointer" />
                       <div className="relative">
                          <MessageCircle size={24} className="hover:text-gray-600 cursor-pointer" />
                          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[8px] font-bold px-1 rounded-full">3</span>
                       </div>
                    </div>
                 </div>
               )}

               {renderContent()}

               <div className="absolute bottom-0 left-0 w-full bg-white border-t border-gray-100 py-3 px-6 flex justify-between items-center z-10 text-black">
                   <Home 
                     size={24} 
                     className={clsx("cursor-pointer transition-colors", activeTab === 'home' ? "text-black fill-black" : "text-gray-400")} 
                     onClick={() => setActiveTab('home')}
                   />
                   <Search 
                     size={24} 
                     className={clsx("cursor-pointer transition-colors", activeTab === 'search' ? "text-black stroke-[3px]" : "text-gray-400")} 
                     onClick={() => setActiveTab('search')}
                   />
                   <PlusSquare 
                     size={24} 
                     className={clsx("cursor-pointer transition-colors", activeTab === 'create' ? "text-black stroke-[2.5px]" : "text-gray-400")} 
                     onClick={() => setActiveTab('create')}
                   />
                   <Film 
                     size={24} 
                     className={clsx("cursor-pointer transition-colors", activeTab === 'reels' ? "text-black fill-black" : "text-gray-400")} 
                     onClick={() => setActiveTab('reels')}
                   />
                   <div 
                     className={clsx("w-6 h-6 rounded-full overflow-hidden border-2 cursor-pointer transition-colors", activeTab === 'profile' ? "border-black" : "border-transparent")}
                     onClick={() => setActiveTab('profile')}
                   >
                     <img src={activeProfile.avatar} className="w-full h-full object-cover" />
                   </div>
               </div>
               
               <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-black rounded-full z-20"></div>
             </>
           ) : (
             renderThreadsContent()
           )}

           {isCopied && (
             <div className="absolute bottom-16 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-black/80 text-white text-xs shadow-lg">
               Copied!
             </div>
           )}
        </div>
      </div>
    </div>
  );
};
