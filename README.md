# React Native E-Commerce App

A modern, functional React Native E-Commerce application with a clean UI, smooth navigation, and a robust state management structure using Redux Toolkit. Built based on best practices and modern mobile design principles.

## Features

- **Authentication**: Includes Login and Signup screens (mocked backend support).
- **Products & Categories**: Fetches real-time products and categories from the [EscuelaJS fake API](https://fakeapi.platzi.com/en/about/introduction/).
- **Search & Filter**: Uses query parameters to filter products dynamically by title and price range.
- **Product Details**: Shows beautiful product imagery, title, description, category badge, and pricing.
- **Cart Management**: Add products, adjust quantities, and manage the shopping cart with real-time total calculation.
- **Checkout Flow**: Fully structured checkout process including Shipping, Payment method selection, and Order Confirmation.
- **State Management**: Powered by **Redux Toolkit** to control Cart, User Auth, and API Data globally.
- **Navigation**: Uses React Navigation v6, including bottom tabs and nested stacks.

## Tech Stack

- **React Native** (Latest)
- **TypeScript**
- **Redux Toolkit** (State Management)
- **React Navigation** (App Navigation)
- **Axios** (Data Fetching)
- **React Native Vector Icons** (UI Iconography)

## Pre-requisites
- Node.js installed (>= 18.x)
- React Native CLI Environment Setup (Android Studio / Xcode)

## How to Install and Run

1. Clone or download this project
2. Install the required Node modules:
   ```bash
   npm install
   ```

3. (For iOS only) Install Pods:
   ```bash
   cd ios && pod install && cd ..
   ```

4. Run the application:
   - For Android:
     ```bash
     npm run android
     ```
   - For iOS:
     ```bash
     npm run ios
     ```

## Submission Details

- **Source Code**: You are viewing it!
- **APK Build**: The `app-debug.apk` is available in the root project directory, as well as `android/app/build/outputs/apk/debug/`.
- **Video Demo**: [Insert Link Here]
- **Screenshots**: [Insert Screenshots Here]

## App Flow Overview

- User starts at a beautiful `Splash / Welcome Screen`.
- Can log in or sign up (stored in Redux).
- Navigates to `Home Screen` showing User's name, horizontal categories scroll, and product list.
- User can explore categories or switch to `Discover Screen` to search specific keywords and apply price filters.
- Products can be tapped to view `Product Details`.
- Items added to the cart increment a badge icon.
- In the `Cart Screen`, users can change quantities or delete items. Total price is calculated instantly.
- Pressing checkout starts the multi-step `Checkout shipping` -> `Payment` -> `Confirmation`.

Happy Coding! 🚀
