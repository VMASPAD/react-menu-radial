"use client";

import { RadialMenuMotion, MenuItem } from "@/components/ui/RadialMenuMotion";
import { RadialMenuGSAP } from "@/components/ui/RadialMenuGSAP";
import { Home, Settings, User, Mail, Bell, Shield, Key, Camera, Video, Music } from "lucide-react";

const getBasicItems = (): MenuItem[] => [
  { id: "1", title: "Home", icon: <Home /> },
  { id: "2", title: "Profile", icon: <User /> },
  { id: "3", title: "Settings", icon: <Settings />, status: "active" },
  { id: "4", title: "Messages", icon: <Mail />, status: "standby" },
  { id: "5", title: "Alerts", icon: <Bell />, status: "offline" },
];

const getSubmenuItems = (): MenuItem[] => [
  { id: "home", title: "Home", icon: <Home /> },
  { 
    id: "media", 
    title: "Media", 
    icon: <Camera />,
    items: [
      { id: "photo", title: "Photo", icon: <Camera />, status: "active" },
      { id: "video", title: "Video", icon: <Video /> },
      { id: "audio", title: "Audio", icon: <Music /> },
    ]
  },
  { 
    id: "security", 
    title: "Security", 
    icon: <Shield />,
    items: [
      { id: "keys", title: "Keys", icon: <Key /> },
      { id: "pass", title: "Password", icon: <Settings /> },
    ]
  },
  { id: "alerts", title: "Alerts", icon: <Bell /> },
];

export function BasicExample() {
  return (
    <div className="flex justify-center items-center h-96 w-full border rounded-xl bg-neutral-950/20 overflow-hidden relative">
      <RadialMenuMotion items={getBasicItems()} />
    </div>
  );
}

export function QuadrantExample() {
  return (
    <div className="flex justify-center items-center h-96 w-full border rounded-xl bg-neutral-950/20 overflow-hidden relative">
      <RadialMenuMotion 
        items={getBasicItems()} 
        position="bottom-right"
        startAngle={-180}
        endAngle={-90}
        radius={220}
        itemSize={80}
      />
      <RadialMenuMotion 
        items={getBasicItems().slice(0, 3)} 
        position="top-left"
        startAngle={0}
        endAngle={90}
        radius={150}
        itemSize={60}
      />
    </div>
  );
}

export function SubMenuExample() {
  return (
    <div className="flex justify-center items-center h-[500px] w-full border rounded-xl bg-neutral-950/20 overflow-hidden relative">
      <RadialMenuMotion items={getSubmenuItems()} radius={180} />
    </div>
  );
}

export function GsapVsMotionExample() {
  return (
    <div className="flex flex-col md:flex-row h-[500px] w-full border rounded-xl bg-neutral-950/20 overflow-hidden relative">
      <div className="flex-1 border-r flex flex-col items-center justify-center relative">
        <span className="absolute top-4 font-mono text-zinc-500">Framer Motion</span>
        <RadialMenuMotion items={getBasicItems()} radius={130} itemSize={65} />
      </div>
      <div className="flex-1 flex flex-col items-center justify-center relative">
        <span className="absolute top-4 font-mono text-zinc-500">GSAP</span>
        <RadialMenuGSAP items={getBasicItems()} radius={130} itemSize={65} />
      </div>
    </div>
  );
}

export function ThemedExample() {
    return (
        <div className="flex justify-center items-center h-96 w-full border rounded-xl bg-slate-100 overflow-hidden relative">
            <RadialMenuMotion 
                items={getBasicItems()} 
                className="text-slate-900"
                itemClassName="bg-white border-slate-200 text-slate-600 hover:border-blue-500 shadow-sm"
                radius={160}
            />
        </div>
    );
}
