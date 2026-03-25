<div align="center">
<img src="./public/icon.png" width="100" height="100">
  <h1>🌀 React Radial Menu</h1>
  <p><strong>The ultimate, highly-customizable circular context menu for modern React applications.</strong></p>

</div>
<img src="./public/banner.png"  >
<br />

## ✨ Stop Building Boring Menus
Transform your user experience with **React Radial Menu**, a stunning, interactive, and physics-driven circular menu component. Whether you need a sleek floating action button (FAB) in the corner of your screen, a central command palette, or deeply nested interactive tool rings, React Radial Menu delivers.

## 🚀 Features

- **Dual Physics Engines**: Choose your flavor! Ships with identical implementations backed by **Framer Motion** and **GSAP**.
- **Infinite Nesting**: Built-in support for sub-menus and recursive drill-downs without writing complex routing logic.
- **Geometry Control**: Limit your radial spread to specific arcs (90°, 180°, etc.) for perfect corner or edge placements.
- **Tailwind Native**: Zero forced inline styles. Target everything with clean Tailwind CSS utility classes.
- **TypeScript First**: End-to-end type safety out of the box.

## 🛠 Tech Stack Supported
- **Framework**: React 19+ / Next.js
- **Styling**: Tailwind CSS / Vanilla CSS
- **Animation**: `@gsap/react` & `gsap` OR `motion/react`

## 📦 Quick Start
Simply copy and paste the `RadialMenuMotion.tsx` or `RadialMenuGSAP.tsx` into your `components/ui` folder, configure your items, and watch it spin into action!

```tsx
import { RadialMenuGSAP, MenuItem } from "@/components/ui/RadialMenuGSAP";
import { Home, Settings, User } from "lucide-react";

const items: MenuItem[] = [
  { id: "1", title: "Home", icon: <Home /> },
  { id: "2", title: "Profile", icon: <User /> },
  { id: "3", title: "Config", icon: <Settings /> },
];

export default function App() {
  return (
    <RadialMenuGSAP 
      items={items} 
      position="center" 
      radius={150} 
    />
  );
}
```

## 📄 License
MIT License. Created by vmaspad.
