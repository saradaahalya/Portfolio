'use client';

import { useInView } from 'react-intersection-observer';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'TraceFlow',
    description: 'A comprehensive tracing and flow visualization tool for understanding system behavior and performance optimization.',
    tags: ['Astro', 'JavaScript', 'CSS', 'GSAP'],
    color: 'purple',
  },
  {
    title: 'FaultLine',
    description: 'Enterprise-grade HTTP/TCP proxy with advanced routing, load balancing, and fault tolerance capabilities.',
    tags: ['Go', 'YAML', 'Cobra CLI', 'HTTP/TCP'],
    color: 'pink',
  },
  {
    title: 'HabitSync',
    description: 'Full-stack habit tracking application with real-time synchronization and intelligent analytics.',
    tags: ['React', 'Tailwind', 'Node.js', 'Express', 'Prisma', 'Supabase'],
    color: 'red',
  },
  {
    title: 'Disease Prediction from Gene Expression',
    description: 'Machine learning pipeline for predictive disease modeling using advanced statistical analysis and dimensionality reduction.',
    tags: ['Python', 'Machine Learning', 'Scikit-learn', 'PCA'],
    color: 'cyan',
  },
];

const colorClasses: Record<string, { border: string; glow: string; tag: string }> = {
  purple: {
    border: 'hover:border-purple-500/50',
    glow: 'shadow-purple-500/20',
    tag: 'bg-purple-500/20 text-purple-300',
  },
  pink: {
    border: 'hover:border-pink-500/50',
    glow: 'shadow-pink-500/20',
    tag: 'bg-pink-500/20 text-pink-300',
  },
  red: {
    border: 'hover:border-red-500/50',
    glow: 'shadow-red-500/20',
    tag: 'bg-red-500/20 text-red-300',
  },
  cyan: {
    border: 'hover:border-cyan-500/50',
    glow: 'shadow-cyan-500/20',
    tag: 'bg-cyan-500/20 text-cyan-300',
  },
};

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="projects" ref={ref} className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-red-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-xs uppercase tracking-widest text-purple-400 glow-text">Featured Work</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2 text-white">Projects</h2>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`group transition-all duration-700 ${
                inView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div
                className={`glass p-8 rounded-xl h-full flex flex-col ${colorClasses[project.color].border} transition-all duration-300 hover:shadow-lg hover:${colorClasses[project.color].glow}`}
              >
                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className={`text-xs px-3 py-1 rounded-full font-medium ${colorClasses[project.color].tag}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4 border-t border-gray-700">
                  <button className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors duration-300 text-sm font-medium">
                    <Github className="w-4 h-4" />
                    View Code
                  </button>
                  <button className="flex items-center gap-2 text-pink-400 hover:text-pink-300 transition-colors duration-300 text-sm font-medium">
                    <ExternalLink className="w-4 h-4" />
                    Learn More
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
