'use client';

import { useInView } from 'react-intersection-observer';
import { Award, Zap, Code2, Lightbulb } from 'lucide-react';

const achievements = [
  {
    icon: Code2,
    title: 'Full-Stack Mastery',
    description: 'Architected and deployed multiple production systems handling millions of operations daily.',
    color: 'purple',
  },
  {
    icon: Zap,
    title: 'Performance Optimization',
    description: 'Achieved 60%+ performance improvements through systematic analysis and optimization.',
    color: 'pink',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Created tools and systems that solve real-world problems with elegant, scalable solutions.',
    color: 'red',
  },
  {
    icon: Award,
    title: 'Quality First',
    description: 'Maintained 95%+ code quality scores with comprehensive testing and documentation practices.',
    color: 'cyan',
  },
];

export default function Achievements() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="achievements" ref={ref} className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl -z-10 transform -translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-xs uppercase tracking-widest text-purple-400 glow-text">Highlights</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2 text-white">Achievements</h2>
        </div>

        {/* Achievements grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            const colorMap: Record<string, { icon: string; border: string; glow: string }> = {
              purple: { icon: 'text-purple-400', border: 'border-purple-500/30', glow: 'hover:shadow-purple-500/20' },
              pink: { icon: 'text-pink-400', border: 'border-pink-500/30', glow: 'hover:shadow-pink-500/20' },
              red: { icon: 'text-red-400', border: 'border-red-500/30', glow: 'hover:shadow-red-500/20' },
              cyan: { icon: 'text-cyan-400', border: 'border-cyan-500/30', glow: 'hover:shadow-cyan-500/20' },
            };

            return (
              <div
                key={index}
                className={`transition-all duration-700 ${
                  inView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className={`glass p-6 rounded-xl border ${colorMap[achievement.color].border} ${colorMap[achievement.color].glow} transition-all duration-300 hover:shadow-lg h-full flex flex-col`}>
                  {/* Icon */}
                  <div className="mb-4">
                    <Icon className={`w-8 h-8 ${colorMap[achievement.color].icon}`} />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-white mb-3">
                    {achievement.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-sm leading-relaxed flex-grow">
                    {achievement.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
