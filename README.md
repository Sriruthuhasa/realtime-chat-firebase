<div align="center">

# 💬 ChatFire

### Real-time Messaging App with Firebase

[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Firebase](https://img.shields.io/badge/Firebase-10-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com)
[![Firestore](https://img.shields.io/badge/Firestore-Realtime-FF6F00?style=for-the-badge&logo=firebase&logoColor=white)](https://firebase.google.com/firestore)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com)

**A WhatsApp-style real-time messaging app — Google/email auth, live Firestore sync, read receipts, online presence, multiple rooms, and offline support.**

</div>

---

## ✨ Features

- 🔐 **Firebase Auth** — Google OAuth + Email/Password sign-in with persistent sessions
- ⚡ **Real-time Firestore** — `onSnapshot` listeners for instant message delivery (no polling)
- 🟢 **Online Presence** — Live online/last-seen status tracked per user
- 📱 **Responsive UI** — Bootstrap 5 responsive layout, works on mobile and desktop
- 💾 **Offline Support** — IndexedDB persistence for offline message caching
- 🏠 **Multi-Room** — Multiple chat rooms with room creation and member management
- 🖼️ **Image Sharing** — Firebase Storage integration for file/image attachments
- 📖 **Read Receipts** — Track which users have read each message

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + React Router v6 |
| Auth | Firebase Authentication (Google + Email) |
| Database | Cloud Firestore (real-time) |
| Storage | Firebase Storage |
| Styling | Bootstrap 5.3 + Bootstrap Icons |
| State | React Context API + Custom Hooks |

## 🚀 Quick Start

```bash
git clone https://github.com/Sriruthuhasa/realtime-chat-firebase.git
cd realtime-chat-firebase
cp .env.example .env
# Fill in your Firebase project credentials in .env
npm install
npm start
```

## 🗂️ Project Structure

```
src/
├── firebase.js              # Firebase init (Auth, Firestore, Storage)
├── context/AuthContext.jsx  # Auth state + Google/email sign in/out
├── hooks/
│   └── useMessages.js       # Firestore onSnapshot, sendMessage, useRooms, useOnlineStatus
├── components/
│   └── ChatMessage.jsx      # Message bubble with avatar, timestamp, read receipts
└── pages/
    ├── Login.jsx             # Google + email/password auth UI
    └── ChatRoom.jsx          # Main chat view, message list, input bar
```

## 📄 License

MIT License
