import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Achievements from '@/components/Achievements';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main className="w-full overflow-x-hidden">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Achievements />
      <Contact />

      {/* Footer */}
      <footer className="border-t border-gray-900/50 py-8 px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-gray-500 text-sm">
          © 2024 Sarada Ahalya. All rights reserved. Crafted with precision and creativity.
        </p>
      </footer>
    </main>
  );
}
