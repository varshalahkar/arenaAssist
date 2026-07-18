import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { Users, ShieldCheck } from "lucide-react";

interface LandingProps {
  onSelectUserType: (type: "fan" | "volunteer") => void;
}

export default function Landing({ onSelectUserType }: LandingProps) {
  return (
    <main className="min-h-screen w-full bg-black text-white flex flex-col justify-center items-center py-12 px-4 relative overflow-hidden">
      {/* Background Decorative Gradients */}
      <div className="absolute inset-0 bg-radial-gradient from-emerald-500/10 via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-radial-gradient from-blue-500/10 via-transparent to-transparent translate-x-[20%] translate-y-[20%] pointer-events-none" />

      {/* Hero Section */}
      <div className="text-center z-10 max-w-3xl mx-auto mb-16 flex flex-col items-center">
        {/* FIFA Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-700 bg-neutral-900/60 backdrop-blur-md text-xs text-neutral-300 font-semibold tracking-wider uppercase mb-6 shadow-lg shadow-black/40">
          <span className="text-emerald-500 animate-pulse">⚽</span> FIFA WORLD CUP 2026
        </div>

        {/* Minimal Monochrome Logo */}
        <div className="mb-6 filter drop-shadow-[0_0_12px_rgba(255,255,255,0.2)]">
          <svg
            width="68"
            height="68"
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-white hover:scale-105 transition-transform duration-300"
          >
            {/* Stadium outer arch */}
            <path
              d="M12 48 C12 22 52 22 52 48"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeDasharray="4 2"
            />
            {/* The 'A' shape representing Arena & Assist */}
            <path
              d="M32 10 L14 50 H24 L32 30 L40 50 H50 Z"
              fill="white"
            />
            {/* Inner football icon inside 'A' */}
            <circle cx="32" cy="41" r="5.5" fill="black" stroke="white" strokeWidth="1.5" />
            <path d="M32 35.5 V46.5 M26.5 41 H37.5" stroke="white" strokeWidth="1" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-white mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-400">
          ArenaAssist
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-neutral-400 max-w-xl mx-auto leading-relaxed">
          Your AI-Powered Matchday Companion. Bridging communication gaps, navigating stadium layouts, and assisting fans and volunteers instantly.
        </p>
      </div>

      {/* Cards Container */}
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 z-10 px-4">
        {/* Card 1: Audience */}
        <Card
          title="Audience"
          description="Access matches, schedules, gate routes, stadium policies, and quick support in multiple languages."
          icon={<Users className="w-12 h-12 text-white" />}
          onClick={() => onSelectUserType("fan")}
        >
          <CanvasRevealEffect
            animationSpeed={3.5}
            containerClassName="bg-emerald-950/60"
            colors={[
              [16, 185, 129],
              [5, 150, 105],
            ]}
          />
        </Card>

        {/* Card 2: Volunteer */}
        <Card
          title="Volunteer"
          description="Access translation services, emergency lookup codes, and general guide rules to help fans."
          icon={<ShieldCheck className="w-12 h-12 text-white" />}
          onClick={() => onSelectUserType("volunteer")}
        >
          <CanvasRevealEffect
            animationSpeed={3.5}
            containerClassName="bg-blue-950/60"
            colors={[
              [59, 130, 246],
              [6, 182, 212],
            ]}
          />
        </Card>
      </div>

      {/* Footer */}
      <footer className="text-center text-neutral-600 py-2 mt-16 border-t border-neutral-900 w-full max-w-xl text-xs z-10">
        © {new Date().getFullYear()} ArenaAssist. FIFA World Cup 2026 Demo.
      </footer>
    </main>
  );
}

// Card Wrapper Component
interface CardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onClick: () => void;
  children: React.ReactNode;
}

const Card = ({ title, description, icon, onClick, children }: CardProps) => {
  const [hovered, setHovered] = React.useState(false);
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      className="border border-neutral-800 bg-neutral-950/40 backdrop-blur-sm rounded-2xl group/canvas-card flex flex-col justify-between p-8 relative h-[26rem] transition-all duration-300 hover:border-neutral-700 cursor-pointer overflow-hidden shadow-2xl shadow-black/80"
    >
      {/* Corner Plus Sign Icons */}
      <Icon className="absolute h-4 w-4 -top-2 -left-2 text-neutral-700 group-hover/canvas-card:text-white transition-colors" />
      <Icon className="absolute h-4 w-4 -bottom-2 -left-2 text-neutral-700 group-hover/canvas-card:text-white transition-colors" />
      <Icon className="absolute h-4 w-4 -top-2 -right-2 text-neutral-700 group-hover/canvas-card:text-white transition-colors" />
      <Icon className="absolute h-4 w-4 -bottom-2 -right-2 text-neutral-700 group-hover/canvas-card:text-white transition-colors" />

      {/* Canvas Reveal Animation on Hover */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-full w-full absolute inset-0 z-0"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Section - Icon & Text */}
      <div className="relative z-10 flex flex-col flex-1 items-start justify-start pointer-events-none">
        {/* Icon container */}
        <div className="p-3 bg-neutral-900 border border-neutral-800 rounded-xl mb-6 shadow-md group-hover/canvas-card:bg-black/50 group-hover/canvas-card:border-white/20 transition-all duration-300">
          {icon}
        </div>
        
        {/* Title */}
        <h2 className="text-2xl font-bold text-white mb-3 tracking-wide">
          {title}
        </h2>
        
        {/* Description */}
        <p className="text-neutral-400 text-sm leading-relaxed group-hover/canvas-card:text-neutral-200 transition-colors">
          {description}
        </p>
      </div>

      {/* Bottom Section - Click Prompt */}
      <div className="relative z-10 mt-auto flex items-center gap-2 text-xs font-semibold text-neutral-500 group-hover/canvas-card:text-white transition-colors duration-300 pointer-events-none">
        <span>ENTER WORKSPACE</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2.5"
          stroke="currentColor"
          className="w-3.5 h-3.5 transform group-hover/canvas-card:translate-x-1 transition-transform"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
        </svg>
      </div>
    </div>
  );
};

// Corner Plus Decorator
const Icon = ({ className, ...rest }: any) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className={className}
      {...rest}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
    </svg>
  );
};
