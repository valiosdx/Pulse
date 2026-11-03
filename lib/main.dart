import 'package:flutter/material.dart';
import 'package:flutter/services.dart';

import 'screens/home_screen.dart';
import 'screens/welcome_screen.dart';
import 'services/store.dart';
import 'theme/pulse_theme.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setSystemUIOverlayStyle(SystemUiOverlayStyle.light);
  final store = await PulseStore.load();
  runApp(PulseApp(store: store));
}

class PulseApp extends StatelessWidget {
  const PulseApp({super.key, required this.store});
  final PulseStore store;

  @override
  Widget build(BuildContext context) {
    return StoreScope(
      store: store,
      child: MaterialApp(title: 'Pulse', debugShowCheckedModeBanner: false, theme: pulseTheme(), home: const _Root()),
    );
  }
}

/// Shows onboarding until a goal is picked, then Home.
class _Root extends StatelessWidget {
  const _Root();

  @override
  Widget build(BuildContext context) => StoreScope.of(context).onboarded ? const HomeScreen() : const WelcomeScreen();
}
