"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Link from "next/link";
import { 
  ArrowRight, 
  Code2, 
  Sparkles, 
  Zap, 
  Layers, 
  CheckCircle2, 
  Home, 
  Settings, 
  User, 
  Bell,
  Box
} from "lucide-react";
import { RadialMenuGSAP } from "@/components/ui/RadialMenuGSAP";

const demoItems = [
  { id: "1", title: "Dashboard", icon: <Home /> },
  { id: "2", title: "Profile", icon: <User /> },
  { id: "3", title: "Alerts", icon: <Bell />, status: "active" as const },
  { id: "4", title: "Settings", icon: <Settings /> },
];

const basicCode = `import { RadialMenuGSAP } from "@/components/ui/RadialMenuGSAP";
import { Home, User, Bell, Settings } from "lucide-react";

const items = [
  { id: "1", title: "Dashboard", icon: <Home /> },
  { id: "2", title: "Profile", icon: <User /> },
  { id: "3", title: "Alerts", icon: <Bell />, status: "active" },
  { id: "4", title: "Settings", icon: <Settings /> },
];

export function HeroMenu() {
  return <RadialMenuGSAP items={items} radius={140} />;
}`;

function ShowcaseTabs() {
  const [activeTab, setActiveTab] = useState<"preview" | "code">("preview");
  const tabRef = useRef<HTMLDivElement>(null);

  return (
    <div ref={tabRef} className="w-full max-w-4xl mx-auto rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden shadow-2xl flex flex-col items-center showcase-container opacity-0">
      {/* Tab Header */}
      <div className="w-full border-b border-zinc-800 flex items-center px-4 pb-0 bg-zinc-900/50">
        <button 
          onClick={() => setActiveTab("preview")}
          className={`px-6 py-3 font-medium text-sm transition-colors relative ${activeTab === "preview" ? "text-orange-500" : "text-zinc-400 hover:text-zinc-300"}`}
        >
          Preview
          {activeTab === "preview" && (
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-orange-500 rounded-t-full" />
          )}
        </button>
        <button 
          onClick={() => setActiveTab("code")}
          className={`px-6 py-3 font-medium text-sm transition-colors relative ${activeTab === "code" ? "text-orange-500" : "text-zinc-400 hover:text-zinc-300"}`}
        >
          Code
          {activeTab === "code" && (
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-orange-500 rounded-t-full" />
          )}
        </button>
      </div>

      {/* Tab Content */}
      <div className="w-full p-8 min-h-[400px] flex items-center justify-center relative bg-dot-pattern">
        {activeTab === "preview" ? (
          <div className="w-full h-full flex items-center justify-center relative min-h-[400px]">
             <RadialMenuGSAP items={demoItems} radius={140} />
          </div>
        ) : (
          <div className="w-full h-full text-left overflow-x-auto bg-zinc-900 rounded-lg p-6 border border-zinc-800">
            <pre className="text-sm font-mono text-zinc-300">
              <code>{basicCode}</code>
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default function LandingPage() {
  const container = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    tl.to(".hero-badge", { opacity: 1, y: 0, duration: 0.6 })
      .to(".hero-title", { opacity: 1, y: 0, duration: 0.8 }, "-=0.4")
      .to(".hero-desc", { opacity: 1, y: 0, duration: 0.8 }, "-=0.6")
      .to(".hero-cta", { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, "-=0.6")
      .to(".showcase-container", { opacity: 1, y: 0, duration: 1, ease: "back.out(1.2)" }, "-=0.2")
      .to(".feature-card", { opacity: 1, y: 0, duration: 0.6, stagger: 0.1 }, "-=0.4");
  }, { scope: container });

  return (
    <div ref={container} className="min-h-screen bg-black text-white selection:bg-orange-500/30 font-sans pb-20">


      <main className="max-w-7xl mx-auto px-6 pt-24 pb-12 overflow-hidden">
        
        {/* Hero Section */}
        <section className="flex flex-col items-center text-center max-w-4xl mx-auto mb-20">
          <div className="hero-badge opacity-0 translate-y-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 text-orange-500 text-sm font-medium mb-8 border border-orange-500/20">
            <Sparkles className="w-4 h-4" />
            <span>With GSAP & Framer Motion support</span>
          </div>

          <h1 className="hero-title opacity-0 translate-y-8 text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-br from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Navigation that spins <br /> a new perspective.
          </h1>

          <p className="hero-desc opacity-0 translate-y-8 text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed">
            Unleash highly-customizable, physics-driven circular context menus. Drop it in your React app, tweak the Tailwind classes, and bring your UI to life in seconds.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full">
            <Link 
              href="/docs" 
              className="hero-cta opacity-0 translate-y-4 w-full sm:w-auto px-8 py-4 rounded-full bg-orange-600 hover:bg-orange-500 text-white font-semibold transition-all transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 shadow-xl shadow-orange-500/20"
            >
              <Code2 className="w-5 h-5" />
              Read the Docs
            </Link>
            <a 
              href="https://github.com/vmaspad/react-menu-radial" 
              target="_blank" 
              rel="noreferrer"
              className="hero-cta opacity-0 translate-y-4 w-full sm:w-auto px-8 py-4 rounded-full bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800 text-white font-semibold transition-all flex items-center justify-center gap-2"
            >
              View on GitHub
            </a>
          </div>
        </section>

        {/* Interactive Showcase */}
        <div className="mb-32 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-[120px] -z-10 pointer-events-none" />
            <ShowcaseTabs />
        </div>

        {/* Features / Tech Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="feature-card opacity-0 translate-y-8 p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col items-start text-left">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6 border border-orange-500/20 text-orange-500">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Dual Physics Engines</h3>
            <p className="text-zinc-400 leading-relaxed">
              Don't lock yourself in. React Radial Menu ships with identical twin components powered by both <strong>GSAP</strong> and <strong>Framer Motion</strong>.
            </p>
          </div>

          <div className="feature-card opacity-0 translate-y-8 p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col items-start text-left">
            <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20 text-blue-500">
              <Layers className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Infinite Nesting</h3>
            <p className="text-zinc-400 leading-relaxed">
              Pass children arrays to any menu item to instantly generate recursive <strong>Sub-Menus</strong> with automatic "back" navigation.
            </p>
          </div>

          <div className="feature-card opacity-0 translate-y-8 p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 flex flex-col items-start text-left">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 border border-emerald-500/20 text-emerald-500">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold mb-3 text-white">Tailwind Native</h3>
            <p className="text-zinc-400 leading-relaxed">
              Forget clunky stylesheets. Complete control over colors, spacing, and hover states using standard <strong>Tailwind CSS</strong> classes.
            </p>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="w-full border-t border-zinc-900 mt-20 pt-10 pb-10 text-center text-zinc-500 text-sm">
        <p>Built with precision by <strong>vmaspad</strong>.</p>
        <p className="mt-2 text-zinc-600">React • TypeScript • Tailwind • GSAP • Framer Motion</p>
      </footer>

      {/* Basic dot pattern CSS injected for landing page background aesthetic */}
      <style dangerouslySetInnerHTML={{ __html: `
        .bg-dot-pattern {
          background-image: radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px);
          background-size: 20px 20px;
        }
      `}} />
    </div>
  );
}
