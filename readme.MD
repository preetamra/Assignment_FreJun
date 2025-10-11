# 📱 React Native Calling App UI

<p align="center">
  <img src="https://img.shields.io/badge/React%20Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native">
  <img src="https://img.shields.io/badge/Redux%20Toolkit-593D88?style=for-the-badge&logo=redux&logoColor=white" alt="Redux">
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo">
</p>

---

## 🧭 Overview

A **cross-platform mobile UI** built with **React Native**, simulating a full **phone calling experience**.
This project showcases **modern mobile architecture**, combining elegant UI/UX design with **Redux Toolkit**, **React Navigation**, and **persistent storage** via **AsyncStorage**.

💡 *The app allows users to browse contacts, make or receive mock calls, and review a complete call history with persistent storage.*

<p align="center">
  *(A short GIF preview of the app would go perfectly here — showing contact browsing, calling, and call log interactions.)*
</p>

---

## ✨ Core Features

✅ **📞 Contact List**
Beautifully paginated contact list fetched from mock data, with smooth infinite scrolling and responsive touch feedback.

✅ **📲 Outgoing Calls**
Initiate simulated calls with a *connecting state* and real-time **dial tone audio** before transitioning to the active call screen.

✅ **📥 Incoming Calls**
Full-screen incoming call UI with **swipe gestures** for answering or rejecting — built using **Reanimated** and **Gesture Handler**.

✅ **🔊 Active Call Screen**
Displays live **call duration**, **caller info**, and **interactive buttons** (mute, speaker, end).

✅ **📖 Persistent Call History**
Every call (incoming, outgoing, missed) is logged with **duration**, **timestamp**, and **caller info**, stored via **AsyncStorage** and reloaded on startup.

✅ **🎵 Realistic Sound Effects**
Authentic dialing, ringing, and call-end tones for an immersive user experience.

✅ **🎨 Modern UI/UX**
Polished **dark theme**, minimalist components, and consistent design patterns for scalability and reusability.

---

## 🛠️ Tech Stack

| Category                  | Technology                                                                                                                                      |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Framework**             | [React Native](https://reactnative.dev/)                                                                                                        |
| **State Management**      | [Redux Toolkit](https://redux-toolkit.js.org/)                                                                                                  |
| **Navigation**            | [React Navigation](https://reactnavigation.org/) (Stack & Tab Navigators)                                                                       |
| **Storage**               | [AsyncStorage](https://react-native-async-storage.github.io/async-storage/)                                                                     |
| **Gestures & Animations** | [Reanimated](https://docs.swmansion.com/react-native-reanimated/) + [Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/) |
| **Icons**                 | [@expo/vector-icons](https://github.com/expo/vector-icons)                                                                                      |
| **Platform**              | [Expo](https://expo.dev/)                                                                                                                       |

---

## 📂 Project Structure

```
📦 ReactNativeCallingApp
├── app/
│   ├── components/        # Reusable UI (ContactCard, CallActionButton, LogCard)
│   ├── screens/           # Screen components (Contacts, CallScreen, History)
│   ├── services/          # Core logic (e.g., audioService.js)
│   └── store/             
│       ├── slices/        # Redux slices (callSlice, contactsSlice, callLogSlice)
│       └── store.js       # Store configuration
├── assets/
│   └── sounds/            # Dial, ring, and call-end sounds
└── App.js                 # Root navigation & Redux provider setup
```

---

## ⚙️ Installation & Setup

**1️⃣ Clone the repository**

```bash
git clone https://github.com/your-username/react-native-calling-app.git
cd react-native-calling-app
```

**2️⃣ Install dependencies**

```bash
npm install
# or
yarn install
```

**3️⃣ Start the development server**

```bash
npm start
# or
expo start
```

**4️⃣ Run the app**

* Scan the QR code from your terminal using **Expo Go** (Android/iOS).
* Or launch it in:

  * **iOS Simulator** → press `i`
  * **Android Emulator** → press `a`

---

## 🔧 How It Works

### 🧩 **Redux State Flow**

* **contactsSlice** → Handles fetching, pagination, and caching of contact data.
* **callSlice** → Finite state machine managing call states (`idle → connecting → active → ended`).

  * Controls mute/speaker modes and plays corresponding sound effects.
* **callLogSlice** → Persists call records using AsyncStorage, reloading them at startup.

### 🧭 **Navigation Logic**

* **Tab Navigator** → Switches between `Contacts` and `History` screens.
* **Stack Navigator** → Displays `IncomingCallScreen` and `ActiveCallScreen` as **modal overlays**, providing a **native call experience**.

---

## 🖼️ UI Preview

*(Optional — add screenshots or GIFs here)*

* Contact list with pagination
* Incoming call swipe screen
* Active call interface with timer
* Call history with timestamps

---

## 💡 Future Improvements

* Integrate real contacts via device access (with permissions).
* Add audio/video call simulation using WebRTC.
* Cloud-sync call logs with Firebase.
* Light/Dark mode toggle.

---

## 👨‍💻 Author

**Preetam Rangadal**
📍 Bangalore, India
📧 [preetamrangadal@gmail.com](mailto:preetamrangadal@gmail.com)
📞 +91 6361710745

---

## ⭐ Support

If you like this project, please consider giving it a **⭐ on GitHub** — it helps others discover it!

---

## 📱 Download APK

You can download the latest Android APK here: [React Native Calling App APK](https://drive.google.com/file/d/1IPBaV8hQGkvZVlEuhRK1rk1Qsb8glle4/view?usp=sharing)
