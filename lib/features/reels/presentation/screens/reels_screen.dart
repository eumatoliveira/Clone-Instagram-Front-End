import 'package:flutter/material.dart';

class ReelsScreen extends StatelessWidget {
  const ReelsScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.black,
      body: PageView.builder(
        scrollDirection: Axis.vertical,
        itemCount: 5,
        itemBuilder: (context, index) {
          return Stack(
            fit: StackFit.expand,
            children: [
              Container(
                color: Colors.black,
                child: const Center(
                  child: Icon(Icons.play_circle_fill, color: Colors.white, size: 64),
                ),
              ),
              Positioned(
                bottom: 20,
                left: 16,
                right: 16,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        const CircleAvatar(
                          radius: 16,
                          backgroundImage: NetworkImage('https://i.pravatar.cc/150'),
                        ),
                        const SizedBox(width: 8),
                        const Text('creator_name', style: TextStyle(color: Colors.white, fontWeight: FontWeight.bold)),
                        const SizedBox(width: 8),
                        OutlinedButton(
                          onPressed: () {},
                          style: OutlinedButton.styleFrom(
                            foregroundColor: Colors.white,
                            side: const BorderSide(color: Colors.white),
                            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 0),
                          ),
                          child: const Text('Follow', style: TextStyle(fontSize: 12)),
                        ),
                      ],
                    ),
                    const SizedBox(height: 8),
                    const Text(
                      'This is a reel description #flutter #ui',
                      style: TextStyle(color: Colors.white),
                    ),
                  ],
                ),
              ),
              const Positioned(
                bottom: 100,
                right: 16,
                child: Column(
                  children: [
                    Icon(Icons.favorite_border, color: Colors.white, size: 30),
                    Text('1.2k', style: TextStyle(color: Colors.white, fontSize: 12)),
                    SizedBox(height: 20),
                    Icon(Icons.chat_bubble_outline, color: Colors.white, size: 30),
                    Text('45', style: TextStyle(color: Colors.white, fontSize: 12)),
                    SizedBox(height: 20),
                    Icon(Icons.send_outlined, color: Colors.white, size: 30),
                  ],
                ),
              ),
            ],
          );
        },
      ),
    );
  }
}
