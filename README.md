# mila — English Learning Web App

A Hebrew-first English learning app, live at **https://ruth-shachar.github.io/mila/**

mila helps Hebrew speakers learn English step by step: an adaptive placement test (A1–C1), structured lessons, spaced-repetition review, and gamified progress — daily streak, stars, and missions — saved locally in the browser.

## Features

- Adaptive placement test that recommends a starting level (A1–C1)
- Structured lessons with immediate feedback, including writing and speaking practice
- Spaced-repetition review (SRS) of learned words
- Gamified progress: daily streak, stars, missions, and a personal word list
- Warm, mobile-friendly RTL interface designed for Hebrew speakers
- Progress persisted locally; lessons resume where you stopped, even after a refresh

## Tech stack

- React Native + Expo (React Native Web)
- React Navigation with hash routing for GitHub Pages
- AsyncStorage for local progress persistence
- Deployed to GitHub Pages

## Development

Built iteratively with Claude Code in VS Code: specifying features, reviewing output, QA-testing edge cases (empty input, refresh mid-lesson, navigation, speaking skip), and refining step by step.

```bash
npm install
npx expo start --web   # run locally
npm run deploy     # build and publish to GitHub Pages
```

## Screenshot

<table><tr><td align="center"><b>Home</b><br><img src="docs/screenshot-home.png" width="320"></td><td align="center"><b>Lesson</b><br><img src="docs/screenshot-lesson.png" width="320"></td></tr></table>
