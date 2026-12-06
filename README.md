# HistoryScrolling

A swipeable history feed for iPhone and Android. Scroll up through full-screen cards: surprising stories that make great conversations, quick facts, and what happened on today's date in history.

Built with [Expo](https://expo.dev) (React Native), so one codebase runs on both iOS and Android. It costs nothing to run: no servers and no paid APIs.

## Features

- Full-screen vertical feed: swipe up for the next card
- Filters: For You (everything mixed), On This Day, Stories, and each era from Ancient to Contemporary
- **Stories**: deep dives like why Roman concrete lasts 2,000 years, each with a "Talk about it" question
- **On This Day**: today's events from Wikipedia's free "On this day" feed, new every day, cached for offline use
- "Explain more" opens the full story; save cards with ♡ and share them with the phone's share sheet

## Try it on your phone

1. Install **Expo Go** from the App Store or Google Play.
2. On a computer with Node.js installed:
   ```bash
   npm install
   npx expo start
   ```
3. Scan the QR code with your phone's camera (iPhone) or the Expo Go app (Android).

## Project layout

- `App.tsx`: app shell, bottom tab bar
- `src/screens/FeedScreen.tsx`: the swipeable feed and filters
- `src/screens/SavedScreen.tsx`: saved cards
- `src/components/FactCard.tsx`: one full-screen card
- `src/components/DetailSheet.tsx`: the "Explain more" sheet
- `src/useOnThisDay.ts`: downloads and caches today's events from Wikipedia
- `src/useFavorites.ts`: saved cards on the device
- `src/data/deepDives.ts`: the Stories (add more here)
- `src/data/facts.ts`: the quick facts

## Publishing to the stores

Use EAS Build (`npx eas-cli@latest build`) to build the iOS and Android apps in the cloud, and `eas submit` to send them to the App Store and Google Play. You need an Apple Developer account ($99/year) and a Google Play developer account ($25 one-time).
