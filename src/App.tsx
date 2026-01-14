import { useState, useEffect, useMemo } from 'react';
import { Sidebar, ViewType } from './components/Sidebar';
import { ContentGrid } from './components/ContentGrid';
import { PhonePreview } from './components/PhonePreview';
import { Analytics } from './components/Analytics';
import { Settings } from './components/Settings';
import { profiles } from './data';
import { usePosts, NewPostInput } from './hooks/usePosts';
import { CreatePostModal } from './components/CreatePostModal';
import { Post } from './types';

function App() {
  const [activeProfileId, setActiveProfileId] = useState(profiles[0].id);
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  
  const { postsByProfile, isLoaded, addPost, updatePost, updatePostStatus, deletePost } = usePosts();

  const activeProfile = profiles.find((p) => p.id === activeProfileId) || profiles[0];
  const activePosts = postsByProfile[activeProfileId] || [];

  // Calculate scheduled counts
  const scheduledCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const profile of profiles) {
      const posts = postsByProfile[profile.id] || [];
      counts[profile.id] = posts.filter(p => p.status === 'scheduled').length;
    }
    return counts;
  }, [postsByProfile]);

  useEffect(() => {
    if (activePosts.length === 0) {
      setSelectedPostId(null);
      return;
    }
    if (!selectedPostId) {
      setSelectedPostId(activePosts[0].id);
    } else {
      const exists = activePosts.some((p) => p.id === selectedPostId);
      if (!exists) {
        setSelectedPostId(activePosts[0].id);
      }
    }
  }, [activePosts, selectedPostId]);

  const selectedPost =
    activePosts.find((p) => p.id === selectedPostId) || activePosts[0] || null;

  const handleCreateClick = () => {
    setEditingPost(null);
    setIsCreateOpen(true);
  };

  const handleEditPost = (post: Post) => {
    setEditingPost(post);
    setIsCreateOpen(true);
  };

  const handleSavePost = (input: NewPostInput) => {
    if (editingPost) {
      updatePost(activeProfileId, editingPost.id, input);
      setEditingPost(null);
    } else {
      const newId = addPost(activeProfileId, input);
      setSelectedPostId(newId);
    }
    setIsCreateOpen(false);
  };

  const handlePublishNow = (postId: string) => {
    updatePostStatus(activeProfileId, postId, 'published');
  };

  const renderMainContent = () => {
    switch (currentView) {
      case 'analytics':
        return <Analytics activeProfile={activeProfile} posts={activePosts} />;
      case 'settings':
        return <Settings />;
      case 'dashboard':
      default:
        return (
          <ContentGrid
            posts={activePosts}
            activeProfile={activeProfile}
            onCreatePost={handleCreateClick}
            onSelectPost={setSelectedPostId}
            onEditPost={handleEditPost}
            onDeletePost={(postId) => deletePost(activeProfileId, postId)}
            isLoaded={isLoaded}
          />
        );
    }
  };

  return (
    <div className="flex h-screen w-full bg-vapor-bg text-white font-sans overflow-hidden selection:bg-vapor-pink selection:text-white">
      <Sidebar
        profiles={profiles}
        activeProfileId={activeProfileId}
        onSelectProfile={(id) => {
          setActiveProfileId(id);
          setSelectedPostId(null);
        }}
        scheduledCounts={scheduledCounts}
        activeView={currentView}
        onSelectView={setCurrentView}
      />
      
      {renderMainContent()}

      <PhonePreview 
        activeProfile={activeProfile} 
        post={selectedPost} 
        allPosts={activePosts}
        onPublishNow={handlePublishNow}
      />
      {isCreateOpen && (
        <CreatePostModal
          isOpen={isCreateOpen}
          onClose={() => {
            setIsCreateOpen(false);
            setEditingPost(null);
          }}
          onSave={handleSavePost}
          activeProfile={activeProfile}
          initialPost={editingPost}
        />
      )}
    </div>
  );
}

export default App;
