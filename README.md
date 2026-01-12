# Cross-Platform App 🚀

A production-ready monorepo boilerplate for building cross-platform applications with shared business logic and UI components.

## 📦 Project Structure

```
cross-platform-app/
├── apps/
│   ├── mobile/          # React Native (Expo) app
│   └── web/             # React web app (Vite)
├── packages/
│   ├── shared/          # Shared business logic (Redux, utilities, types)
│   └── ui/              # Shared UI components (platform-specific)
├── package.json         # Root package.json with workspaces
├── turbo.json          # Turborepo configuration
└── tsconfig.json       # Base TypeScript config
```

## 🛠️ Tech Stack

### Mobile (apps/mobile)
- **Framework**: React Native with Expo
- **Navigation**: Expo Router
- **Language**: TypeScript

### Web (apps/web)
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router
- **Language**: TypeScript

### Shared Packages
- **State Management**: Redux Toolkit
- **Type System**: TypeScript
- **Monorepo Tool**: Turborepo

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18.0.0
- npm >= 10.0.0

### Installation

1. **Clone or navigate to the project directory**:
```bash
cd C:\Users\Dell\.gemini\antigravity\scratch\cross-platform-app
```

2. **Install dependencies**:
```bash
npm install
```

This will install dependencies for all packages and apps in the monorepo.

### Development

#### Run Web App
```bash
npm run web
```
Opens at `http://localhost:5173`

#### Run Mobile App
```bash
npm run mobile
```
This starts the Expo development server. You can:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your phone

#### Run Both Apps Simultaneously
```bash
npm run dev
```

### Building

#### Build All Packages
```bash
npm run build
```

#### Build Specific App
```bash
# Web only
cd apps/web
npm run build

# Mobile (creates production build)
cd apps/mobile
npx expo build
```

## 📁 Package Details

### `packages/shared`
Contains shared business logic that works on both platforms:
- **Redux Store**: Centralized state management
- **Slices**: Redux slices (e.g., `counterSlice`)
- **Hooks**: Typed Redux hooks (`useAppDispatch`, `useAppSelector`)
- **Utils**: Helper functions
- **Types**: Shared TypeScript types

**Usage**:
```typescript
import { useAppSelector, increment } from '@cross-platform-app/shared';
```

### `packages/ui`
Contains shared UI components with platform-specific implementations:

**Pattern**:
```
Button/
├── Button.tsx         # Shared interface & props
├── Button.native.tsx  # React Native implementation
└── Button.web.tsx     # Web implementation
```

**Usage**:
```typescript
import { Button } from '@cross-platform-app/ui';

// Works on both platforms!
<Button title="Click me" onPress={() => console.log('Clicked')} />
```

## 🎨 Adding New Components

### 1. Create Shared Interface
```typescript
// packages/ui/src/MyComponent/MyComponent.tsx
export interface MyComponentProps {
  title: string;
  onPress: () => void;
}
```

### 2. Create Platform Implementations

**Native** (`MyComponent.native.tsx`):
```typescript
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MyComponentProps } from './MyComponent';

export const MyComponent: React.FC<MyComponentProps> = ({ title, onPress }) => {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text>{title}</Text>
    </TouchableOpacity>
  );
};
```

**Web** (`MyComponent.web.tsx`):
```typescript
import React from 'react';
import { MyComponentProps } from './MyComponent';

export const MyComponent: React.FC<MyComponentProps> = ({ title, onPress }) => {
  return (
    <button onClick={onPress}>
      {title}
    </button>
  );
};
```

### 3. Export from Package
```typescript
// packages/ui/src/index.ts
export { MyComponent } from './MyComponent/MyComponent';
export type { MyComponentProps } from './MyComponent/MyComponent';
```

## 🔧 Adding New Redux Slices

1. Create slice in `packages/shared/src/store/slices/`:
```typescript
// mySlice.ts
import { createSlice } from '@reduxjs/toolkit';

export const mySlice = createSlice({
  name: 'myFeature',
  initialState: { /* ... */ },
  reducers: { /* ... */ },
});

export const { myAction } = mySlice.actions;
```

2. Add to store:
```typescript
// packages/shared/src/store/index.ts
import { mySlice } from './slices/mySlice';

export const store = configureStore({
  reducer: {
    counter: counterSlice.reducer,
    myFeature: mySlice.reducer, // Add here
  },
});
```

3. Export from package:
```typescript
// packages/shared/src/index.ts
export { mySlice, myAction } from './store/slices/mySlice';
```

## 📱 Platform-Specific Code

The build tools automatically resolve platform-specific files:

- **Mobile**: `.native.tsx` → `.tsx` → `.ts`
- **Web**: `.web.tsx` → `.tsx` → `.ts`

This allows you to share interfaces while providing platform-optimized implementations.

## 🧪 Type Checking

```bash
# Check all packages
npm run type-check

# Check specific package
cd packages/shared
npm run type-check
```

## 🧹 Cleaning

```bash
# Clean all build artifacts and node_modules
npm run clean

# Clean specific app
cd apps/web
npm run clean
```

## 📝 Scripts Reference

| Command | Description |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run dev` | Run all apps in dev mode |
| `npm run web` | Run web app only |
| `npm run mobile` | Run mobile app only |
| `npm run build` | Build all packages |
| `npm run type-check` | Type check all packages |
| `npm run clean` | Clean all build artifacts |

## 🎯 Next Steps

1. **Set this as your active workspace** in your IDE
2. **Customize the example**: Replace the counter example with your actual features
3. **Add more shared components**: Create reusable UI components in `packages/ui`
4. **Add API integration**: Use RTK Query in `packages/shared` for API calls
5. **Configure environment variables**: Add `.env` files for different environments
6. **Setup CI/CD**: Configure GitHub Actions or similar for automated builds

## 📚 Learn More

- [Turborepo Documentation](https://turbo.build/repo/docs)
- [Expo Documentation](https://docs.expo.dev/)
- [Vite Documentation](https://vitejs.dev/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)
- [React Native Documentation](https://reactnative.dev/)

## 🤝 Contributing

This is a boilerplate project. Feel free to customize it for your needs!

---

**Happy Coding! 🚀**
