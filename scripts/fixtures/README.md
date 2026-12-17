# App screenshot fixtures

The twelve PNGs in `src/assets/screens` were rendered on 18 December 2026 from the actual Bookkin Flutter widget tree at app revision `710f0aea99baefb39a18debed472f66438e53fca` using Flutter 3.41.6 / Dart 3.11.4. Each is a 390 × 844 logical-pixel viewport captured at 2×, giving **780 × 1688 PNG pixels**.

| Files | Actual screen |
| --- | --- |
| `home-{en,hant,hans}.png` | `AppShell` → Home tab, showing `HomeBookCard` discussions supplied by the offline `HomeFixture` |
| `profile-{en,hant,hans}.png` | `AppShell` → `ProfileScreen`, Bookshelf section with `WireframeShelfTier` collections |
| `people-{en,hant,hans}.png` | `AppShell` → `PeopleScreen`, public discovery cards with interests and favourite covers |
| `scan-{en,hant,hans}.png` | `BookScannerScreen`, review stage with three selected books and the real add-to-bookshelf action |

Names, counts and book selections are local examples. Home, Profile and People use the app's packaged `assets/portrait_books` edition thumbnails. The scan uses a synthetic input made from Bookkin's own default `BookCover` artwork. The fixture supplies the three recognition results through the scanner's `analyze` callback and returns no catalog matches. No production account, private photo, service token or live provider result is used.

From the website checkout with the app in the neighbouring `bookkin` folder, set `$flutter` to the local Flutter executable and run

```powershell
$flutter = "$env:LOCALAPPDATA\Bookkin\sdk-3.41.6\flutter\bin\flutter.bat"
Push-Location ..\bookkin
try { & $flutter pub get --enforce-lockfile } finally { Pop-Location }
.\scripts\refresh-app-screens.ps1 -Flutter $flutter
npm run verify
```

The script temporarily copies `website_screens_preview_test.dart` into the app's `tool` directory beside `preview_support.dart`, captures each locale in a separate Flutter process, and removes the temporary file in `finally`. It refuses to overwrite an existing fixture. Fonts use local Roboto/MaterialIcons from the Flutter SDK and Microsoft JhengHei/Georgia from Windows. The website build regenerates the localized sharing images from the new profiles.

The capture fixture checks the image dimensions, navigation icons and the presence of Home discussion cards. The three locale runs use sample data without a production login, camera or external provider.
