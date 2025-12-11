import { HeroSection } from './components/HeroSection';

export default function Home() {
  return (
    <main className="w-full">
      <HeroSection />

      {/* Services section placeholder */}
      <section
        id="services"
        className="min-h-screen bg-zinc-900 text-white flex items-center justify-center"
      >
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-zinc-400">Services section coming soon...</p>
        </div>
      </section>

      {/* Contact section placeholder */}
      <section
        id="contact"
        className="min-h-screen bg-black text-white flex items-center justify-center"
      >
        <div className="text-center">
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <p className="text-zinc-400">Contact section coming soon...</p>
        </div>
      </section>
    </main>
  );
}
