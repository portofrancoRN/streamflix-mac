<h1 align="center">StreamFlix for macOS</h1>

<p align="center">
  <img src="images/logo-macos.png" alt="StreamFlix for macOS" height="120px" />
  <br />
  <img src="https://img.shields.io/badge/macOS-Apple_Silicon_%2B_Intel-2aa9b8?style=for-the-badge&logo=apple&logoColor=white" alt="macOS universal" />
  <br />
  <strong>macOS universal build</strong> of Streamflix Desktop, the desktop port of Streamflix Reborn
  <br />
  Unofficial build of <a href="https://github.com/MyLuxy/streamflix-desktop">MyLuxy/streamflix-desktop</a>, maintained by Portofranco
  <br />
  <br />
   <a href="https://github.com/portofrancoRN/streamflix-mac/releases/latest"><img src="https://img.shields.io/github/downloads/portofrancoRN/streamflix-mac/total?style=for-the-badge&logo=github" alt="Downloads" /></a>
  <a href="https://ko-fi.com/myluxy"><img src="https://img.shields.io/badge/Sponsor_MyLuxy-Ko--fi-db61a2?style=for-the-badge&logo=kofi&logoColor=white" alt="Sponsor MyLuxy on Ko-fi" /></a>
</p>

<details>
  <summary>Table of Contents</summary>

- [About the project](#about-the-project)
- [Features](#features)
- [Installation](#installation)
- [How the build works](#how-the-build-works)
- [Legal Disclaimer](#legal-disclaimer)
- [Credits & Authors](#credits--authors)
- [License](#license)
</details>

## About the project

<p align="center">
  <img src="images/screenshot.jpg" alt="Streamflix Preview">
</p>

MyLuxy stopped publishing macOS builds after version 1.0.13. This repository brings them back as a universal app for Apple Silicon and Intel Macs.

**Streamflix Desktop** is a standalone desktop port of [Streamflix Reborn](https://git.gay/streamflix-reborn2/streamflix), itself a community continuation of the original Streamflix project created by [Lory-Stan TANASI](https://github.com/stantanasi). This port swaps the Android app shell for a Kotlin/JVM backend and a Next.js web UI, packaged as a native desktop app with Electron.

Streamflix Desktop provides a user interface for accessing publicly available streaming content from various third-party providers, aggregated behind a single local backend.

This app is designed for educational purposes and personal use only. Users are responsible for ensuring they have proper authorization to access any content they view through this application.

### Features

- Open-source and ad-free interface
- Aggregates content from multiple third-party providers
- No account required for the app interface
- Download the contents
- Resume from last playback position
- Runs as a native macOS app on Apple Silicon and Intel
- Notifies you when a new macOS build is available

For Windows and Linux, use [the original project](https://github.com/MyLuxy/streamflix-desktop/releases/latest).

### Built with

- [Kotlin](https://kotlinlang.org) (backend, `shared/` + `desktop/`)
- [Retrofit](https://square.github.io/retrofit) / [OkHttp](https://square.github.io/okhttp) / [Jsoup](https://jsoup.org)
- [Next.js](https://nextjs.org) / [React](https://react.dev) (frontend, `web/`)
- [Electron](https://www.electronjs.org) (desktop shell, `desktop-client/`)
- Coroutines

## Installation

1. Download the `.dmg` from the [latest release](https://github.com/portofrancoRN/streamflix-mac/releases/latest).
2. Drag StreamFlix into Applications.
3. The app is not notarized by Apple, so run this once in Terminal:

```bash
xattr -cr /Applications/StreamFlix.app
```

Updates are not installed automatically: when the app tells you a new version is available, download it and replace the old one.

## How the build works

This repository does not contain the app source code. A GitHub Actions workflow checks for new releases of the original project every 6 hours, applies the macOS changes in [`mac/`](mac/), builds both architectures and publishes a universal `.dmg`. ffmpeg (GPL) is included through the ffmpeg-static package.

Please report macOS packaging problems here; for the app itself, see the [original project](https://github.com/MyLuxy/streamflix-desktop).

## Legal Disclaimer

**IMPORTANT: This application is for educational and personal use only.**

- Streamflix does not host, store, or distribute any copyrighted content
- All content is sourced from third-party providers and websites
- Users are solely responsible for ensuring they have legal rights to access any content
- The developers do not endorse or encourage copyright infringement
- Users must comply with all applicable laws in their jurisdiction
- Any legal issues should be directed to the actual content providers
- This app functions as a search engine aggregator only
- No copyrighted material is stored on our servers

## Legal Notice

This application is provided "as is" for educational purposes. The developers:
- Do not claim ownership of any content
- Do not profit from copyrighted material
- Do not control third-party content providers
- Encourage users to support content creators through legal means
- Recommend using official streaming services when available

## Credits & Authors

### Original Creator
- **[Lory-Stan TANASI](https://github.com/stantanasi)** - Original Streamflix project creator

### Streamflix Reborn
- **[streamflix-reborn2](https://github.com/streamflix-reborn2)** - Streamflix Reborn maintainer (Android version)

### Desktop Port
- **[MyLuxy](https://github.com/MyLuxy)** - Desktop port maintainer

### macOS universal build
- **[Portofranco](https://github.com/portofrancoRN)** - macOS build maintainer

## License

This project is licensed under the `Apache-2.0` License - see the [LICENSE](LICENSE) file for details

<p align="center">
  <br />
  © 2022 Lory-Stan TANASI. All rights reserved (original project)
  <br />
  © 2025 Streamflix Reborn. Built with respect for the original work.
</p>
