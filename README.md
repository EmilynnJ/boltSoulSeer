# SoulSeer

A Community of Gifted Psychics

## Description

SoulSeer is a platform connecting spiritual seekers with gifted psychic readers. Our mission is to provide ethical, compassionate, and judgment-free spiritual guidance while maintaining fair standards for our readers.

## Features

- Live psychic readings via chat, voice, or video
- Live streaming sessions
- Community features and discussions
- Secure payment processing
- Reader profiles and reviews
- Digital products and courses

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- Supabase
- Capacitor
- Twilio (Video)
- Agora (Live Streaming)
- Stripe (Payments)

## Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## Building for Mobile

### Android
```bash
npm run build
npm run cap:sync
npm run cap:open:android
```

### iOS
```bash
npm run build
npm run cap:sync
npm run cap:open:ios
```

## Environment Variables

Create a `.env` file with the following variables:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_key
VITE_SOCKET_URL=your_socket_url
VITE_AGORA_APP_ID=your_agora_app_id
```

## License

Copyright © 2024 SoulSeer. All rights reserved.