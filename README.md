# AgriTrust Mobile App

A React Native mobile application built with Expo for smart agriculture and blockchain-based supply chain transparency.

## 🌱 Features

- **Smart IoT Monitoring**: Real-time monitoring of soil moisture, temperature, and crop health
- **Blockchain Traceability**: Immutable supply chain tracking from farm to table
- **QR Code Scanning**: Product verification and authenticity checking
- **Farmer Dashboard**: Comprehensive farming management tools
- **Consumer Portal**: Product verification and transparency features

## 📱 Tech Stack

- **Framework**: React Native with Expo SDK 53
- **Navigation**: React Navigation 7
- **UI Components**: React Native built-in components with custom styling
- **Camera**: Expo Camera for QR code scanning
- **Storage**: AsyncStorage for local data persistence
- **Gradients**: Expo Linear Gradient for beautiful UI

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g @expo/cli`
- Expo Go app on your mobile device (for testing)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/lastcookiee/AgriTrust.git
cd AgriTrust
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Scan the QR code with Expo Go app to run on your device

### Available Scripts

- `npm start` - Start the Expo development server
- `npm run android` - Start on Android emulator/device
- `npm run ios` - Start on iOS simulator/device
- `npm run web` - Start web version

## 📂 Project Structure

```
mobile-app/
├── src/
│   ├── components/          # Reusable UI components
│   ├── screens/            # Screen components
│   ├── contexts/           # React contexts
│   ├── config/             # App configuration
│   ├── types/              # TypeScript type definitions
│   └── utils/              # Utility functions
├── assets/                 # Images, icons, and other assets
├── App.tsx                 # Main app component
└── app.json               # Expo configuration
```

## 🔧 Configuration

The app configuration is managed through:
- `app.json` - Expo configuration
- `src/config/` - App-specific configurations
- `.env.example` - Environment variables template

## 📱 Deployment

### Web Deployment
```bash
npm run web
expo build:web
```

### Mobile App Build
```bash
# Install EAS CLI
npm install -g @expo/eas-cli

# Build for Android
eas build --platform android

# Build for iOS
eas build --platform ios
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 📞 Contact

- GitHub: [@lastcookiee](https://github.com/lastcookiee)
- Project Link: [https://github.com/lastcookiee/AgriTrust](https://github.com/lastcookiee/AgriTrust)

---

Built with ❤️ for sustainable agriculture and transparent food systems.
