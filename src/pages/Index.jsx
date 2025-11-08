/** @jsxImportSource @emotion/react */
import { useState, useCallback, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Header from '../components/Header';
import AuthModal from '../components/AuthModal';
import PostEditor from '../components/PostEditor';
import PostCard from '../components/PostCard';
import { INITIAL_POSTS } from '../constants/posts';
import { container, main, postsContainer, emptyState, emptyStateIcon, emptyStateTitle, emptyStateText } from '../styles/index.styles';

const Index = () => {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const { user } = useAuth();
  
  const getPostsKey = useCallback((userEmail) => {
    return userEmail ? `threadly_posts_${userEmail}` : 'threadly_posts_guest';
  }, []);

  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    try {
      const postsKey = getPostsKey(user?.email);
      const savedPosts = localStorage.getItem(postsKey);
      if (savedPosts) {
        setPosts(JSON.parse(savedPosts));
      } else {
        setPosts(INITIAL_POSTS);
      }
      setIsInitialized(true);
    } catch (error) {
      console.error('Failed to load posts:', error);
      setPosts(INITIAL_POSTS);
      setIsInitialized(true);
    }
  }, [user, getPostsKey]);

  useEffect(() => {
    if (!isInitialized) return;
    
    try {
      const postsKey = getPostsKey(user?.email);
      localStorage.setItem(postsKey, JSON.stringify(posts));
    } catch (error) {
      console.error('Failed to save posts:', error);
    }
  }, [posts, user, getPostsKey, isInitialized]);

  const openAuthModal = useCallback(() => {
    setShowAuthModal(true);
  }, []);

  const closeAuthModal = useCallback(() => {
    setShowAuthModal(false);
  }, []);

  const handlePublish = useCallback((content) => {
    const newPost = {
      id: Date.now(),
      userName: user.username || user.email.split('@')[0],
      userAvatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username || user.email}`,
      timestamp: 'Just now',
      emoji: '✨',
      content,
      userEmail: user.email,
    };
    setPosts(prevPosts => [newPost, ...prevPosts]);
  }, [user]);

  return (
    <div css={container}>
      <Header onLoginClick={openAuthModal} />
      
      <main css={main}>
        <PostEditor
          onRequireAuth={openAuthModal}
          onPublish={handlePublish}
        />

        <div css={postsContainer}>
          {posts.length === 0 ? (
            <div css={emptyState}>
              <div css={emptyStateIcon}>📝</div>
              <h3 css={emptyStateTitle}>No posts yet</h3>
              <p css={emptyStateText}>
                Be the first to share something! {user ? 'Start writing above.' : 'Sign in to create a post.'}
              </p>
            </div>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onRequireAuth={openAuthModal}
              />
            ))
          )}
        </div>
      </main>

      <AuthModal
        isOpen={showAuthModal}
        onClose={closeAuthModal}
      />
    </div>
  );
};

export default Index;
