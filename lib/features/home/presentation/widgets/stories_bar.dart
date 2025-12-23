import 'package:flutter/material.dart';
import '../../../../core/widgets/custom_avatar.dart';

class StoriesBar extends StatelessWidget {
  const StoriesBar({super.key});

  @override
  Widget build(BuildContext context) {
    return Container(
      height: 110,
      decoration: BoxDecoration(
        border: Border(
          bottom: BorderSide(
            color: Theme.of(context).colorScheme.outline,
            width: 0.5,
          ),
        ),
      ),
      child: ListView.builder(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 12),
        itemCount: 10,
        itemBuilder: (context, index) {
          if (index == 0) {
            return _buildAddStory(context);
          }
          return _buildStoryItem(index);
        },
      ),
    );
  }

  Widget _buildAddStory(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(right: 12, top: 12),
      child: Column(
        children: [
          Stack(
            children: [
              const CustomAvatar(
                imageUrl: 'https://i.pravatar.cc/150?u=me',
                size: 64,
              ),
              Positioned(
                bottom: 0,
                right: 0,
                child: Container(
                  padding: const EdgeInsets.all(2),
                  decoration: const BoxDecoration(
                    color: Colors.white,
                    shape: BoxShape.circle,
                  ),
                  child: Container(
                    padding: const EdgeInsets.all(2),
                    decoration: const BoxDecoration(
                      color: Color(0xFF135BEC),
                      shape: BoxShape.circle,
                    ),
                    child: const Icon(Icons.add, color: Colors.white, size: 16),
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 6),
          const Text('Your Story', style: TextStyle(fontSize: 11, color: Colors.grey)),
        ],
      ),
    );
  }

  Widget _buildStoryItem(int index) {
    return Padding(
      padding: const EdgeInsets.only(right: 12, top: 12),
      child: Column(
        children: [
          CustomAvatar(
            imageUrl: 'https://i.pravatar.cc/150?u=$index',
            size: 64,
            hasStory: true,
            isSeen: index > 5,
          ),
          const SizedBox(height: 6),
          Text('user_$index', style: const TextStyle(fontSize: 11)),
        ],
      ),
    );
  }
}
