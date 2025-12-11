'use client';

import { useReducedMotion } from '../hooks/useReducedMotion';
import dynamic from 'next/dynamic';
import { Suspense } from 'react';

// Dynamically import ThreeScene to avoid SSR issues
const ThreeScene = dynamic(() => import('./ThreeScene').then(mod => ({ default: mod.ThreeScene })), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gradient-to-br from-indigo-900/20 to-purple-900/20" />,
});

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-black"
    >
      {/* Background gradient */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-black to-purple-950"
        aria-hidden="true"
      />

      {/* Blurred glow elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/30 rounded-full filter blur-3xl opacity-30 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/30 rounded-full filter blur-3xl opacity-20 pointer-events-none" />

      {/* Three.js Canvas or Static Fallback */}
      <div className="absolute inset-0 w-full h-full">
        {!prefersReducedMotion ? (
          <Suspense
            fallback={
              <div className="w-full h-full bg-gradient-to-br from-indigo-900/20 to-purple-900/20" />
            }
          >
            <ThreeScene />
          </Suspense>
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-indigo-900/20 to-purple-900/20" />
        )}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 py-24">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white leading-tight">
            Bold, Creative,
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {' '}Modern Design
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto leading-relaxed">
            HeyBlynk transforms your vision into stunning digital experiences. We craft
            beautiful interfaces, powerful animations, and seamless interactions that
            captivate your audience.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <a
              href="#services"
              className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-indigo-500/50 transition-all duration-300 transform hover:scale-105"
            >
              Explore Services
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-zinc-600 text-zinc-100 font-semibold rounded-lg hover:border-indigo-400 hover:text-indigo-300 transition-all duration-300"
            >
              Get Started
            </a>
          </div>

          {/* Scroll indicator */}
          <div className="pt-12 animate-bounce">
            <svg
              className="w-6 h-6 mx-auto text-zinc-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 14l-7 7m0 0l-7-7m7 7V3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
