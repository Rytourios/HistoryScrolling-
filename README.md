# HistoryScrolling

A swipeable history feed for iPhone and Android. Scroll up through full-screen cards, one moment in history at a time.

Built with [Expo](https://expo.dev) (React Native), so one codebase runs on both iOS and Android.

## Features

- Full-screen vertical feed, shuffled on every launch
- Filter by era: Ancient, Medieval, Renaissance, Early Modern, Modern, Contemporary
- Save facts with ♡; saved facts stay on the device
- Share any fact with the phone's share sheet
- "Read more" opens the Wikipedia article

## Try it on your phone

1. Install **Expo Go** from the App Store or Google Play.
2. On a computer with Node.js installed:
   ```bash
   npm install
   npx expo start
   ```
3. Scan the QR code with your phone's camera (iPhone) or the Expo Go app (Android).

## Project layout

- `App.tsx`: app shell and bottom tab bar
- `src/screens/FeedScreen.tsx`: the swipeable feed and era filter
- `src/screens/SavedScreen.tsx`: saved facts
- `src/components/FactCard.tsx`: one full-screen card
- `src/data/facts.ts`: the history facts (add more here)
- `src/useFavorites.ts`: saves favorites on the device

## Publishing to the stores

Use EAS Build (`npx eas-cli@latest build`) to build the iOS and Android apps in the cloud, and `eas submit` to send them to the App Store and Google Play. You need an Apple Developer account ($99/year) and a Google Play developer account ($25 one-time).
