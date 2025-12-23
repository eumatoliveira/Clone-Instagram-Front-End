import 'package:flutter/material.dart';
import '../../../../core/widgets/custom_avatar.dart';
import '../../domain/models/post.dart';
import 'package:cached_network_image/cached_network_image.dart';

class PostWidget extends StatelessWidget {
  final Post post;

  const PostWidget({super.key, required this.post});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Header
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          child: Row(
            children: [
              CustomAvatar(
                imageUrl: post.user.profileImageUrl,
                size: 32,
              ),
              const SizedBox(width: 10),
              Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    post.user.username,
                    style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                  ),
                  if (post.user.location != null)
                    Text(
                      post.user.location!,
                      style: const TextStyle(fontSize: 11, color: Colors.grey),
                    ),
                ],
              ),
              const Spacer(),
              const Icon(Icons.more_horiz),
            ],
          ),
        ),
        // Media
        AspectRatio(
          aspectRatio: 4 / 5,
          child: CachedNetworkImage(
            imageUrl: post.imageUrl,
            fit: BoxFit.cover,
            placeholder: (context, url) => Container(color: Colors.grey[200]),
          ),
        ),
        // Interaction Buttons
        Padding(
          padding: const EdgeInsets.all(8.0),
          child: Row(
            children: [
              Icon(post.isLiked ? Icons.favorite : Icons.favorite_border,
                  color: post.isLiked ? Colors.red : null, size: 28),
              const SizedBox(width: 16),
              const Icon(Icons.chat_bubble_outline, size: 26),
              const SizedBox(width: 16),
              const Icon(Icons.send_outlined, size: 26),
              const Spacer(),
              Icon(post.isBookmarked ? Icons.bookmark : Icons.bookmark_border, size: 28),
            ],
          ),
        ),
        // Likes & Caption
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'Liked by ${post.likes}',
                style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
              ),
              const SizedBox(height: 4),
              RichText(
                text: TextSpan(
                  style: DefaultTextStyle.of(context).style,
                  children: [
                    TextSpan(
                      text: '${post.user.username} ',
                      style: const TextStyle(fontWeight: FontWeight.bold),
                    ),
                    TextSpan(text: post.caption),
                  ],
                ),
              ),
              if (post.commentCount > 0)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 4),
                  child: Text(
                    'View all ${post.commentCount} comments',
                    style: const TextStyle(color: Colors.grey, fontSize: 13),
                  ),
                ),
              Text(
                post.timeAgo.toUpperCase(),
                style: const TextStyle(color: Colors.grey, fontSize: 10),
              ),
              const SizedBox(height: 12),
            ],
          ),
        ),
      ],
    );
  }
}
