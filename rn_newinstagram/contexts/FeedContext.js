import React, { createContext, useContext, useState } from 'react';
import { api } from '../services/api';

const FeedContext = createContext();

export function FeedProvider({ children }) {
  const [posts, setPosts] = useState([]);
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadPosts = async (userId) => {
    setLoading(true);
    try {
      const userPosts = await api.getPosts(userId);
      setPosts(userPosts);
      return userPosts;
    } catch (error) {
      console.error('Failed to load posts:', error);
      return [];
    } finally {
      setLoading(false);
    }
  };

  const createPost = async (postData) => {
    try {
      const newPost = await api.createPost(postData);
      setPosts([newPost, ...posts]);
      return newPost;
    } catch (error) {
      console.error('Failed to create post:', error);
      throw error;
    }
  };

  const deletePost = async (postId) => {
    try {
      await api.deletePost(postId);
      setPosts(posts.filter(p => p.id !== postId));
    } catch (error) {
      console.error('Failed to delete post:', error);
      throw error;
    }
  };

  const likePost = async (postId) => {
    try {
      await api.likePost(postId);
      // Update local state
      setPosts(posts.map(p => 
        p.id === postId 
          ? { ...p, likes: [...p.likes, 'me'] }
          : p
      ));
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  };

  const unlikePost = async (postId) => {
    try {
      await api.unlikePost(postId);
      setPosts(posts.map(p => 
        p.id === postId 
          ? { ...p, likes: p.likes.filter(id => id !== 'me') }
          : p
      ));
    } catch (error) {
      console.error('Failed to unlike post:', error);
    }
  };

  const loadStories = async (userId) => {
    try {
      const userStories = await api.getStories(userId);
      setStories(userStories);
      return userStories;
    } catch (error) {
      console.error('Failed to load stories:', error);
      return [];
    }
  };

  const createStory = async (storyData) => {
    try {
      const newStory = await api.createStory(storyData);
      setStories([...stories, newStory]);
      return newStory;
    } catch (error) {
      console.error('Failed to create story:', error);
      throw error;
    }
  };

  const deleteStory = async (storyId) => {
    try {
      await api.deleteStory(storyId);
      setStories(stories.filter(s => s.id !== storyId));
    } catch (error) {
      console.error('Failed to delete story:', error);
      throw error;
    }
  };

  const value = {
    posts,
    stories,
    loading,
    loadPosts,
    createPost,
    deletePost,
    likePost,
    unlikePost,
    loadStories,
    createStory,
    deleteStory,
  };

  return <FeedContext.Provider value={value}>{children}</FeedContext.Provider>;
}

export function useFeed() {
  const context = useContext(FeedContext);
  if (!context) {
    throw new Error('useFeed must be used within FeedProvider');
  }
  return context;
}
