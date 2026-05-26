# Discount App Mobile Application

React Native mobile application for the Discount App Project. It provides user screens for browsing sellers, categories, products, search, login, profile, settings, verification, and virtual cards.

## Git Repository

```text
origin: git@github.com:Spiderotech/Discount_Mobile_application.git
```

## Stack

- React Native 0.75.4
- React 18.3.1
- TypeScript
- React Navigation
- NativeWind
- Axios
- Google Sign-In
- React Native SVG
- React Native Image Picker
- Jest

## Setup

```bash
npm install
```

For iOS:

```bash
cd ios
pod install
cd ..
```

## Start Metro

```bash
npm start
```

## Run Android

```bash
npm run android
```

## Run iOS

```bash
npm run ios
```

## Test

```bash
npm test
```

## Lint

```bash
npm run lint
```

## Main Navigation

Main stack routes:

```text
Splash
Main
Search
Learning
Entertainment
Fashion
Personal
Technology
Sellerproduct
Settings
Auth
Profile
Virtualcard
```

Main bottom tabs:

```text
Home
Categories
Account
```

## API Configuration

Current API constants:

```text
utils/user/constant.ts
utils/admin/constant.ts
utils/seller/constant.ts
```

Current local API URLs:

```text
http://192.168.1.9:3000/api/v1/user
http://192.168.1.9:3000/api/v1/admin
http://192.168.1.9:3000/api/v1/seller
```

Before release, replace these with the hosted backend API URL.

## Folder Structure

```text
Discount_Mobile_application
|-- App.tsx
|-- Navigation.tsx
|-- index.js
|-- package.json
|-- README.md
|-- MOBILE_APP_DOCUMENTATION.md
|-- android
|-- ios
|-- screens
|-- components
|-- utils
`-- __tests__
```

## Status

The mobile app is not released or hosted yet. It currently points to a local backend server IP address.

Full mobile documentation: [MOBILE_APP_DOCUMENTATION.md](./MOBILE_APP_DOCUMENTATION.md)
