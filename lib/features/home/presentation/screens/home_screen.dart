import 'package:flutter/material.dart';
import '../widgets/stories_bar.dart';
import '../widgets/post_widget.dart';
import '../../domain/models/post.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    final List<Post> mockPosts = [
      Post(
        id: '1',
        user: User(
          username: 'marcos_travels',
          profileImageUrl: 'https://i.pravatar.cc/150?u=marcos',
          location: 'Bali, Indonesia',
        ),
        imageUrl: 'https://picsum.photos/id/10/800/1000',
        caption: 'Exploring the hidden gems of Bali. The water here is absolutely unreal! 🌊 #travel #wanderlust',
        likes: 'ana_bel and 2,453 others',
        timeAgo: '2 hours ago',
        commentCount: 128,
        isLiked: true,
      ),
      Post(
        id: '2',
        user: User(
          username: 'tech_daily',
          profileImageUrl: 'https://i.pravatar.cc/150?u=tech',
          location: 'San Francisco, CA',
        ),
        imageUrl: 'https://picsum.photos/id/1/800/800',
        caption: 'The new processor is insane. Unboxing soon. 🚀 Stay tuned for the benchmarks!',
        likes: 'david_photo and 12k others',
        timeAgo: '5 hours ago',
        commentCount: 842,
      ),
    ];

    return Scaffold(
      appBar: AppBar(
        title: const Text('NewInstagram'),
        actions: [
          IconButton(
            icon: const Icon(Icons.favorite_border),
            onPressed: () {},
          ),
          IconButton(
            icon: const Icon(Icons.send_outlined),
            onPressed: () {},
          ),
        ],
      ),
      body: RefreshIndicator(
        onRefresh: () async => await Future.delayed(const Duration(seconds: 1)),
        child: CustomScrollView(
          slivers: [
            const SliverToBoxAdapter(child: StoriesBar()),
            SliverList(
              delegate: SliverChildBuilderDelegate(
                (context, index) => PostWidget(post: mockPosts[index]),
                childCount: mockPosts.length,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
