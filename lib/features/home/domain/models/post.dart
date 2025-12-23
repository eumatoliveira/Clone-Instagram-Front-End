class User {
  final String username;
  final String profileImageUrl;
  final String? location;

  User({
    required this.username,
    required this.profileImageUrl,
    this.location,
  });
}

class Post {
  final String id;
  final User user;
  final String imageUrl;
  final String caption;
  final String likes;
  final String timeAgo;
  final int commentCount;
  final bool isLiked;
  final bool isBookmarked;

  Post({
    required this.id,
    required this.user,
    required this.imageUrl,
    required this.caption,
    required this.likes,
    required this.timeAgo,
    this.commentCount = 0,
    this.isLiked = false,
    this.isBookmarked = false,
  });
}
