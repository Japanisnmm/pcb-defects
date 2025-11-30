"use client";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";


export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-start overflow-hidden pb-20">
      <BackgroundRippleEffect />

      {/* Hero Section */}
      <div className="mt-32 md:mt-40 lg:mt-48 w-full px-4">
        <h2 className="relative z-10 mx-auto max-w-4xl text-center text-3xl font-bold text-neutral-800 md:text-5xl lg:text-7xl dark:text-neutral-100">
          Team : <span className="text-red-500">RedBanana</span>
        </h2>
        <p className="relative z-10 mx-auto mt-6 max-w-2xl text-center text-base md:text-lg text-neutral-600 dark:text-neutral-400">
          AI-powered PCB defect detection system. Upload your PCB images and get
          instant analysis of common defects including missing holes, mouse
          bites, open circuits, and short circuits with high accuracy.
        </p>
      </div>
    </div>
  );
}
