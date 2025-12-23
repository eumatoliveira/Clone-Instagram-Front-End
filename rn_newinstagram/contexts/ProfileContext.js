import React, { createContext, useContext, useState } from 'react';
import { api } from '../services/api';

const ProfileContext = createContext();

export function ProfileProvider({ children }) {
  const [profiles, setProfiles] = useState(new Map());
  const [loading, setLoading] = useState(false);

  const loadProfile = async (userId) => {
    if (profiles.has(userId)) {
      return profiles.get(userId);
    }

    setLoading(true);
    try {
      const profile = await api.getProfile(userId);
      if (profile) {
        setProfiles(new Map(profiles).set(userId, profile));
        return profile;
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
    return null;
  };

  const followUser = async (userId) => {
    try {
      await api.followUser(userId);
      // Reload profile to get updated follower count
      const updatedProfile = await api.getProfile(userId);
      if (updatedProfile) {
        setProfiles(new Map(profiles).set(userId, updatedProfile));
      }
    } catch (error) {
      console.error('Failed to follow user:', error);
      throw error;
    }
  };

  const unfollowUser = async (userId) => {
    try {
      await api.unfollowUser(userId);
      const updatedProfile = await api.getProfile(userId);
      if (updatedProfile) {
        setProfiles(new Map(profiles).set(userId, updatedProfile));
      }
    } catch (error) {
      console.error('Failed to unfollow user:', error);
      throw error;
    }
  };

  const getFollowers = async (userId, limit) => {
    try {
      return await api.getFollowers(userId, limit);
    } catch (error) {
      console.error('Failed to get followers:', error);
      return [];
    }
  };

  const value = {
    profiles,
    loading,
    loadProfile,
    followUser,
    unfollowUser,
    getFollowers,
  };

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}

export function useProfile() {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within ProfileProvider');
  }
  return context;
}
