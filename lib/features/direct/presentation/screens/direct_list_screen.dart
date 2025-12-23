import 'package:flutter/material.dart';

class DirectListScreen extends StatelessWidget {
  const DirectListScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Direct Messages'),
        actions: [
          IconButton(icon: const Icon(Icons.add), onPressed: () {}),
        ],
      ),
      body: ListView.builder(
        itemCount: 10,
        itemBuilder: (context, index) {
          return ListTile(
            leading: CircleAvatar(
              backgroundImage: NetworkImage('https://i.pravatar.cc/150?u=$index'),
            ),
            title: Text('User $index'),
            subtitle: const Text('Sent a message • 2h'),
            trailing: const Icon(Icons.camera_alt_outlined),
          );
        },
      ),
    );
  }
}
