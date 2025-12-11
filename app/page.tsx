"use client";

import { SectionShell, SectionHeading, MetricPill, BlurOrb, SmoothScroll } from "@/components";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      
      {/* Hero Section */}
      <SectionShell id="hero" fullHeight className="flex items-center justify-center">
        <BlurOrb color="primary" size="lg" className="top-1/4 right-1/4" />
        <BlurOrb color="secondary" size="md" className="bottom-1/4 left-1/4" />
        
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <SectionHeading
            title="Premium Digital Experiences"
            subtitle="Crafted with innovation and precision. Welcome to HeyBlynk, where creativity meets technology."
            gradient="neon"
            size="lg"
            className="mb-8"
          />
          
          <button className="mt-8 px-8 py-4 bg-gradient-primary text-black font-bold rounded-lg hover:opacity-90 transition-opacity">
            Get Started
          </button>
        </div>
      </SectionShell>

      {/* Features Section */}
      <SectionShell id="features" className="bg-neutral-900">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            title="Powerful Features"
            subtitle="Everything you need to create stunning digital experiences"
            gradient="primary"
            className="mb-16 text-center"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "✨",
                label: "Design",
                description: "Beautiful, responsive interfaces that work on any device"
              },
              {
                icon: "⚡",
                label: "Performance",
                description: "Lightning-fast load times with optimized assets"
              },
              {
                icon: "🔧",
                label: "Development",
                description: "Modern tech stack with React, TypeScript, and Three.js"
              }
            ].map((feature, index) => (
              <div key={index} className="p-6 bg-neutral-800 rounded-xl border border-neutral-700 hover:border-cyan-500/50 transition-colors">
                <div className="text-3xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-2">{feature.label}</h3>
                <p className="text-neutral-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionShell>

      {/* Stats Section */}
      <SectionShell id="stats" className="flex items-center justify-center">
        <BlurOrb color="accent" size="md" className="top-1/3 left-1/4" />
        
        <div className="relative z-10 max-w-6xl mx-auto">
          <SectionHeading
            title="Proven Results"
            subtitle="Our track record speaks for itself"
            gradient="accent"
            className="mb-12 text-center"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { label: "Projects", value: "500+" },
              { label: "Clients", value: "150+" },
              { label: "Uptime", value: "99.9%" },
              { label: "Team", value: "50+" }
            ].map((metric, index) => (
              <MetricPill
                key={index}
                label={metric.label}
                value={metric.value}
                variant="primary"
              />
            ))}
          </div>
        </div>
      </SectionShell>

      {/* CTA Section */}
      <SectionShell id="cta" className="bg-neutral-900 flex items-center justify-center">
        <div className="max-w-2xl mx-auto text-center">
          <SectionHeading
            title="Ready to Create Something Amazing?"
            subtitle="Let's work together to bring your vision to life"
            gradient="secondary"
            size="md"
            className="mb-8"
          />
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-secondary text-white font-bold rounded-lg hover:opacity-90 transition-opacity">
              Contact Us
            </button>
            <button className="px-8 py-4 border-2 border-cyan-500 text-cyan-400 font-bold rounded-lg hover:bg-cyan-500/10 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </SectionShell>

      {/* Footer */}
      <footer className="bg-neutral-900 border-t border-neutral-800 py-8">
        <div className="max-w-6xl mx-auto px-8 text-center text-neutral-400">
          <p>&copy; 2024 HeyBlynk. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
