This is a new [**React Native**](https://reactnative.dev) project, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

# Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

# Learn More

To learn more about React Native, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.




📱 React Native CLI Boilerplate (Production Ready)

This repository provides a minimal, production-ready React Native CLI boilerplate designed for teams.
It focuses on clean structure, strict hygiene, and fork-friendly defaults without over-engineering.

🧱 Project Structure

The application code is separated from native entry points for better scalability.

.
├── android/                # Android native code
├── ios/                    # iOS native code (macOS only)
├── src/                    # Application source code
│   ├── App.tsx             # Root App component
│   ├── index.ts            # AppRegistry entry
│   ├── config/
│   │   └── env.ts          # Environment variables access layer
│   ├── components/         # Reusable UI components
│   ├── screens/            # Screen-level components
│   ├── services/           # API / business logic
│   └── utils/              # Helpers & utilities
├── index.js                # Native entry point (DO NOT REMOVE)
├── .eslintrc.js            # ESLint configuration
├── .eslintignore           # ESLint ignore rules
├── .prettierrc             # Prettier formatting rules
├── .gitignore              # Git hygiene rules
├── metro.config.js         # Metro bundler config
├── package.json
└── README.md

🚪 Entry Points Explained

This project intentionally uses two entry files:

index.js (root)

Native entry point used by Android/iOS.
It only bootstraps the app.

src/index.ts

Actual application entry point.
Registers the app with React Native.

🔐 Environment Variables

Environment variables are handled using react-native-config.

Files

.env → local only (ignored by git)

.env.example → committed for reference

🧹 Linting & Formatting

This boilerplate enforces consistent code quality using ESLint and Prettier.

Tools Used

ESLint

Prettier

TypeScript ESLint

React & React Native ESLint plugins

Key Principles

Prettier controls formatting

ESLint focuses on logic and best practices

No noisy or over-strict rules

CI-safe defaults



📝 Work Done Today

Verified React Native CLI setup and Metro bundler

Fixed black screen by rendering visible content in App.tsx

Added a minimal, working Button component

Confirmed button press handling using console.log / alerts

Created a clean src/-based architecture

Added placeholder files to avoid empty folders:

components/Button.tsx

components/index.ts

screens/index.ts

services/api.ts

utils/index.ts

navigation/AppNavigator.tsx

Set up staging and production environment support using react-native-config

Verified Fast Refresh and Metro cache reset behavior

Ensured boilerplate runs correctly on Android device/emulator