import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'core/theme/app_theme.dart';
import 'core/navigation/app_scaffold.dart';

void main() {
  runApp(
    MultiProvider(
      providers: [
        // ViewModels will be added here
      ],
      child: const NewInstagramApp(),
    ),
  );
}

class NewInstagramApp extends StatelessWidget {
  const NewInstagramApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'NewInstagram',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      darkTheme: AppTheme.darkTheme,
      themeMode: ThemeMode.system,
      home: const AppScaffold(),
    );
  }
}
