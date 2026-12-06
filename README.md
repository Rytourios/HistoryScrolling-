# HistoryScrolling

A swipeable feed for iPhone and Android that explains what's happening in the world (wars, big political news, fun and surprising stories) in plain language, mixed with history stories that make great conversations.

Built with [Expo](https://expo.dev) (React Native), so one codebase runs on both iOS and Android.

## Features

- Full-screen vertical feed: swipe up for the next story
- Filters: For You (news and history mixed), Conflicts, Politics, Fun, History
- Every card has a "Talk about it" question, and "Explain more" opens the backstory and why it matters
- News updates automatically twice a day and still shows the last download when offline
- Save cards with ♡ (kept on the device) and share them with the phone's share sheet

## How the news works

1. A GitHub Action (`.github/workflows/news-feed.yml`) runs twice a day.
2. It runs `pipeline/src/build-feed.ts`, which pulls recent headlines from BBC News, NPR, Al Jazeera and The Guardian.
3. Claude picks about 12 important or interesting stories and explains each one simply: what happened, the backstory, why it matters, and a conversation question.
4. The result is saved to `feed/news.json` in this repository, and the app downloads it.

### Turning it on

1. Create an API key at https://console.anthropic.com (this is paid per use; see the cost note below).
2. In this repository on GitHub, go to **Settings → Secrets and variables → Actions → New repository secret**, name it `ANTHROPIC_API_KEY` and paste the key.
3. Go to **Actions → Update news feed → Run workflow** to run it right away.

Without a key, the job still works but only copies the raw headlines.

**Cost:** each run costs roughly $0.10 to $0.30 with the default model (Claude Opus 5.5), so twice a day is about $6 to $18 a month. To spend much less, add a repository variable (Settings → Secrets and variables → Actions → Variables) named `FEED_MODEL` with the value `claude-haiku-5-5`. That costs around a cent a run, with simpler writing.

## Adding history stories

- `src/data/deepDives.ts`: longer stories with "Explain more" text and a conversation question
- `src/data/facts.ts`: shorter quick facts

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
- `src/useNews.ts`: downloads and caches the news
- `src/useFavorites.ts`: saved cards on the device
- `pipeline/`: the news job that runs on GitHub

## Publishing to the stores

Use EAS Build (`npx eas-cli@latest build`) to build the iOS and Android apps in the cloud, and `eas submit` to send them to the App Store and Google Play. You need an Apple Developer account ($99/year) and a Google Play developer account ($25 one-time).
