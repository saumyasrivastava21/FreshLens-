# FreshLens

**See Freshness. Reduce Waste.**

A premium SaaS web application for AI-powered food freshness detection and waste reduction.

## Features

- 🎨 **Premium Design**: Apple-inspired minimal UI with glassmorphism effects
- 🌙 **Dark Mode**: Default dark mode with smooth theme switching
- 👏 **Clap Toggle**: Clap near your microphone to toggle between dark/light mode
- 📊 **Analytics Dashboard**: Comprehensive charts and insights
- 📸 **Image Upload**: Drag & drop image upload with AI processing simulation
- 📱 **Responsive**: Mobile-first design that works on all devices
- ⚡ **Fast**: Built with Vite for lightning-fast development and builds

## Tech Stack

- **React 18** with TypeScript
- **Vite** for build tooling
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **Zustand** for state management
- **React Router** for routing
- **Sonner** for toast notifications

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

### Build for Production

```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── ui/           # Base UI components (Button, Card, etc.)
│   └── layout/       # Layout components (Navbar, Sidebar)
├── pages/            # Page components
├── hooks/            # Custom React hooks
├── store/            # Zustand state management
├── types/            # TypeScript type definitions
└── utils/            # Utility functions
```

## Features in Detail

### Clap Toggle
Clap near your microphone to automatically toggle between dark and light themes. The feature uses the Web Audio API to detect sound spikes and includes debounce logic to prevent rapid toggles.

### Pages

1. **Landing Page**: Hero section with animated gradient background, feature cards, and CTA buttons
2. **Authentication**: Glassmorphism login/signup form
3. **Dashboard**: Summary cards with animated counters and food item grid
4. **Upload**: Drag & drop image upload with AI processing simulation
5. **History**: Searchable and filterable table of all scanned items
6. **Analytics**: Charts showing freshness trends, category distribution, waste reduction, and savings

## Design System

- **Primary Color**: Emerald Green (#10B981)
- **Background**: Deep Navy / Charcoal (dark mode)
- **Typography**: Inter font family
- **Border Radius**: 2xl (1rem) for cards
- **Shadows**: Soft shadows with glow effects

## License

MIT

