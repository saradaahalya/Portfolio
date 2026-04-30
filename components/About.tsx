'use client';

import { useInView } from 'react-intersection-observer';

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section id="about" ref={ref} className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-xs uppercase tracking-widest text-purple-400 glow-text">About Me</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2 text-white">Who I Am</h2>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left column */}
          <div className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}>
            <div className="glass p-8 rounded-xl">
              <p className="text-gray-300 leading-relaxed mb-6 text-lg">
                I&apos;m a developer passionate about creating elegant solutions to complex problems. With experience spanning full-stack development, infrastructure, and machine learning, I bridge the gap between cutting-edge technology and intuitive user experiences.
              </p>
              <p className="text-gray-300 leading-relaxed text-lg">
                Whether I&apos;m architecting scalable systems, optimizing performance, or exploring data patterns, I approach every challenge with curiosity and rigor.
              </p>
            </div>
          </div>

          {/* Right column */}
          <div className={`transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}>
            <div className="space-y-4">
              <div className="glass p-6 rounded-lg hover:border-pink-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/20">
                <h3 className="text-pink-400 font-bold mb-2 glow-text-pink">Philosophy</h3>
                <p className="text-gray-400 text-sm">Code is for humans first, machines second. I build with clarity and maintainability in mind.</p>
              </div>
              <div className="glass p-6 rounded-lg hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20">
                <h3 className="text-purple-400 font-bold mb-2 glow-text">Focus</h3>
                <p className="text-gray-400 text-sm">Building systems that scale, perform, and provide genuine value to users.</p>
              </div>
              <div className="glass p-6 rounded-lg hover:border-red-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20">
                <h3 className="text-red-400 font-bold mb-2 glow-text-red">Growth</h3>
                <p className="text-gray-400 text-sm">Constantly learning new technologies and refining my craft.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
