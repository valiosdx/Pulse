import 'package:flutter/material.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';

import 'screens/home_screen.dart';
import 'screens/welcome_screen.dart';
import 'services/store.dart';
import 'theme/pulse_theme.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  // Inter Tight ships in assets/google_fonts, so the app never downloads fonts.
  GoogleFonts.config.allowRuntimeFetching = false;
  LicenseRegistry.addLicense(() async* {
    final ofl = await rootBundle.loadString('assets/google_fonts/OFL.txt');
    yield LicenseEntryWithLineBreaks(['google_fonts'], ofl);
  });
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
