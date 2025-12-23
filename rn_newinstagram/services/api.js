// Mock API service for backend operations

import { User, Post, Story, Highlight } from '../models';

// Mock database
const mockUsers = new Map();
const mockPosts = new Map();
const mockStories = new Map();
const mockHighlights = new Map();

// Initialize with sample data
function initializeMockData() {
  // Sample users
  const user1 = new User({
    id: '1',
    username: 'qveenherby',
    displayName: 'QVEEN HERBY',
    avatar: 'https://i.pravatar.cc/150?u=qveen',
    bio: 'Artist\nwriter of bops • face of @qveenstudio [STREAM ✨\nMAD QVEEN]',
    website: 'ffm.to/mad_qveen_cruella',
    isVerified: true,
    postsCount: 265,
    followersCount: 974000,
    followingCount: 444,
    followers: ['user2', 'user3'],
  });

  const user2 = new User({
    id: '2',
    username: 'violalavalle',
    displayName: 'vio',
    avatar: 'https://i.pravatar.cc/150?u=viola',
    bio: 'things i do\nfits i wear\npics i take',
    isPrivate: true,
    postsCount: 5,
    followersCount: 176,
    followingCount: 121,
    highlights: [
      { id: 'h1', title: 'some pics', cover: 'https://picsum.photos/id/100/200' },
      { id: 'h2', title: 'a teenager', cover: 'https://picsum.photos/id/101/200' },
      { id: 'h3', title: 'where i go', cover: 'https://picsum.photos/id/102/200' },
      { id: 'h4', title: 'tiger', cover: 'https://picsum.photos/id/103/200' },
    ],
  });

  const user3 = new User({
    id: '3',
    username: 'jacob_w',
    displayName: 'Jacob West',
    avatar: 'https://i.pravatar.cc/150?u=jacob',
    bio: 'Digital goodies designer @pixsellz\nEverything is designed.',
    postsCount: 54,
    followersCount: 834,
    followingCount: 162,
  });

  mockUsers.set('1', user1);
  mockUsers.set('2', user2);
  mockUsers.set('3', user3);
  mockUsers.set('me', user3); // Current user

  // Sample posts
  const post1 = new Post({
    id: 'p1',
    userId: '3',
    type: 'post',
    media: [{ type: 'image', url: 'https://picsum.photos/id/50/400' }],
    caption: 'The game in Japan was amazing and I want to share some photos',
    location: 'Tokyo, Japan',
    likes: ['u1', 'u2', 'craig_love'],
    comments: [],
  });

  mockPosts.set('p1', post1);
}

initializeMockData();

// API methods
export const api = {
  // User operations
  async getProfile(userId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return mockUsers.get(userId) || null;
  },

  async getCurrentUser() {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockUsers.get('me');
  },

  async updateProfile(userId, updates) {
    await new Promise(resolve => setTimeout(resolve, 400));
    const user = mockUsers.get(userId);
    if (user) {
      Object.assign(user, updates);
      mockUsers.set(userId, user);
      return user;
    }
    return null;
  },

  async followUser(userId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const currentUser = mockUsers.get('me');
    const targetUser = mockUsers.get(userId);
    
    if (currentUser && targetUser) {
      if (!currentUser.following.includes(userId)) {
        currentUser.following.push(userId);
        currentUser.followingCount++;
        targetUser.followers.push('me');
        targetUser.followersCount++;
      }
      return true;
    }
    return false;
  },

  async unfollowUser(userId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const currentUser = mockUsers.get('me');
    const targetUser = mockUsers.get(userId);
    
    if (currentUser && targetUser) {
      currentUser.following = currentUser.following.filter(id => id !== userId);
      currentUser.followingCount = Math.max(0, currentUser.followingCount - 1);
      targetUser.followers = targetUser.followers.filter(id => id !== 'me');
      targetUser.followersCount = Math.max(0, targetUser.followersCount - 1);
      return true;
    }
    return false;
  },

  async getFollowers(userId, limit = 20) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const user = mockUsers.get(userId);
    if (!user) return [];
    
    return user.followers.slice(0, limit).map(id => mockUsers.get(id)).filter(Boolean);
  },

  // Post operations
  async getPosts(userId) {
    await new Promise(resolve => setTimeout(resolve, 400));
    return Array.from(mockPosts.values()).filter(post => post.userId === userId);
  },

  async createPost(postData) {
    await new Promise(resolve => setTimeout(resolve, 500));
    const post = new Post({
      id: `p${Date.now()}`,
      userId: 'me',
      ...postData,
      createdAt: new Date(),
    });
    mockPosts.set(post.id, post);
    
    // Update user's post count
    const user = mockUsers.get('me');
    if (user) {
      user.postsCount++;
    }
    
    return post;
  },

  async deletePost(postId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    const post = mockPosts.get(postId);
    if (post && post.userId === 'me') {
      mockPosts.delete(postId);
      const user = mockUsers.get('me');
      if (user) {
        user.postsCount = Math.max(0, user.postsCount - 1);
      }
      return true;
    }
    return false;
  },

  async likePost(postId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const post = mockPosts.get(postId);
    if (post && !post.likes.includes('me')) {
      post.likes.push('me');
      mockPosts.set(postId, post);
      return true;
    }
    return false;
  },

  async unlikePost(postId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const post = mockPosts.get(postId);
    if (post) {
      post.likes = post.likes.filter(id => id !== 'me');
      mockPosts.set(postId, post);
      return true;
    }
    return false;
  },

  // Story operations
  async getStories(userId) {
    await new Promise(resolve => setTimeout(resolve, 300));
    return Array.from(mockStories.values())
      .filter(story => story.userId === userId && !story.isExpired);
  },

  async createStory(storyData) {
    await new Promise(resolve => setTimeout(resolve, 400));
    const story = new Story({
      id: `s${Date.now()}`,
      userId: 'me',
      ...storyData,
    });
    mockStories.set(story.id, story);
    return story;
  },

  async deleteStory(storyId) {
    await new Promise(resolve => setTimeout(resolve, 200));
    const story = mockStories.get(storyId);
    if (story && story.userId === 'me') {
      mockStories.delete(storyId);
      return true;
    }
    return false;
  },

  // Discovery/Search operations
  async search(query) {
    await new Promise(resolve => setTimeout(resolve, 400));
    const users = Array.from(mockUsers.values())
      .filter(user => 
        user.username.toLowerCase().includes(query.toLowerCase()) ||
        user.displayName.toLowerCase().includes(query.toLowerCase())
      );
    return { users, posts: [], hashtags: [] };
  },

  async getDiscoverContent(category = 'all') {
    await new Promise(resolve => setTimeout(resolve, 500));
    // Mock discovery content
    return {
      igtv: [
        { id: 'igtv1', title: 'Drone over Cali', thumbnail: 'https://picsum.photos/id/200/300/400', views: '1.2M' },
        { id: 'igtv2', title: 'Interface design', thumbnail: 'https://picsum.photos/id/201/300/400', views: '800K' },
      ],
      recommended: Array.from({ length: 20 }, (_, i) => ({
        id: `rec${i}`,
        thumbnail: `https://picsum.photos/id/${210 + i}/300/300`,
        type: i % 3 === 0 ? 'reel' : 'post',
      })),
    };
  },

  // Media upload (mock)
  async uploadMedia(file) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    // In real app, this would upload to cloud storage
    return {
      url: URL.createObjectURL(file),
      type: file.type.startsWith('video') ? 'video' : 'image',
    };
  },
};
