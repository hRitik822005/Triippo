# Triippo – Stay Booking Mobile App

Triippo is a mobile app built with Expo and React Native for discovering and sharing unique stays around the world. It is the mobile version of the Triippo web app and uses the same Node.js, Express and MongoDB backend.

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native + Expo | Cross-platform mobile app (Android and iOS) |
| JavaScript | App and server code |
| Node.js + Express | Backend REST API |
| MongoDB Atlas + Mongoose | Database |
| Passport (session login) | Authentication |
| Cloudinary + Multer | Listing photo uploads |
| Leaflet + OpenStreetMap | Listing location map |
| AsyncStorage | Saves the last loaded listings for offline viewing |

## Features

- Browse listings with photos and prices
- Search by location and filter by category
- Show prices with GST using a toggle
- Listing details with host, description and map
- Sign up, log in and log out
- Add, edit and delete your own listings, with photo upload
- Post and delete reviews with star ratings
- View previously loaded listings without internet

## Project Structure

```
triippo-app/
├── App.js                  # Navigation and login state
├── app.json                # Expo configuration
├── assets/                 # Logo, icons and images
└── src/
    ├── api.js              # Backend address and request helpers
    ├── theme.js            # Shared styles
    └── screens/
        ├── HomeScreen.js
        ├── DetailScreen.js
        ├── AuthScreen.js
        └── FormScreen.js
```

## Screenshots

<p>
  <img src="Auth.jpeg" width="220" alt="Login" />
  <img src="Map.jpeg" width="220" alt="Map" />
  <img src="Rating.jpeg" width="220" alt="Reviews" />
</p>
```

## Installation and Setup

1. Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/triippo-app.git
cd triippo-app
```

2. Install dependencies

```bash
npm install
```

3. Set your backend address in `src/api.js`

```js
export const API_URL = 'https://your-backend-address.com';
```

4. Start the app

```bash
npx expo start
```

Scan the QR code with **Expo Go** on your phone, with the phone and computer on the same Wi-Fi.

## Backend

The app needs the Triippo web backend running with the mobile API routes (`/api/...`) deployed. The backend needs its own environment variables (database URL, session secret and Cloudinary keys). Never commit them to GitHub.

## Build an Android APK

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

## Author

Developed by Khilesh Dewangan.

## License

This project is for educational and development purposes.
