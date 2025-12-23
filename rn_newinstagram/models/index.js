// Data models for the application

export class User {
  constructor(data) {
    this.id = data.id;
    this.username = data.username;
    this.displayName = data.displayName;
    this.avatar = data.avatar;
    this.bio = data.bio;
    this.website = data.website;
    this.isVerified = data.isVerified || false;
    this.isPrivate = data.isPrivate || false;
    this.postsCount = data.postsCount || 0;
    this.followersCount = data.followersCount || 0;
    this.followingCount = data.followingCount || 0;
    this.followers = data.followers || [];
    this.following = data.following || [];
    this.highlights = data.highlights || [];
  }
}

export class Post {
  constructor(data) {
    this.id = data.id;
    this.userId = data.userId;
    this.type = data.type; // 'post', 'reel', 'igtv'
    this.media = data.media; // array of { type: 'image'|'video', url }
    this.caption = data.caption;
    this.location = data.location;
    this.likes = data.likes || [];
    this.comments = data.comments || [];
    this.createdAt = data.createdAt || new Date();
    this.isCarousel = data.media && data.media.length > 1;
  }

  get likesCount() {
    return this.likes.length;
  }

  get commentsCount() {
    return this.comments.length;
  }
}

export class Story {
  constructor(data) {
    this.id = data.id;
    this.userId = data.userId;
    this.type = data.type; // 'image', 'video', 'boomerang'
    this.media = data.media;
    this.duration = data.duration || 5;
    this.viewers = data.viewers || [];
    this.isCloseFriends = data.isCloseFriends || false;
    this.createdAt = data.createdAt || new Date();
    this.expiresAt = data.expiresAt || new Date(Date.now() + 24 * 60 * 60 * 1000);
  }

  get isExpired() {
    return new Date() > this.expiresAt;
  }

  get viewersCount() {
    return this.viewers.length;
  }
}

export class Highlight {
  constructor(data) {
    this.id = data.id;
    this.userId = data.userId;
    this.title = data.title;
    this.cover = data.cover;
    this.stories = data.stories || [];
    this.createdAt = data.createdAt || new Date();
  }
}
