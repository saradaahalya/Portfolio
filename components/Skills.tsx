'use client';

import { useInView } from 'react-intersection-observer';

const skillCategories = [
  {
    name: 'Frontend',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Next.js', 'GSAP', 'Astro'],
    color: 'purple',
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Express', 'Go', 'Python', 'REST APIs', 'GraphQL'],
    color: 'pink',
  },
  {
    name: 'Databases',
    skills: ['PostgreSQL', 'Supabase', 'Prisma', 'Firebase', 'Redis', 'DynamoDB'],
    color: 'red',
  },
  {
    name: 'DevOps & Tools',
    skills: ['Git', 'Docker', 'CLI Development', 'Cobra', 'YAML', 'GitHub Actions'],
    color: 'cyan',
  },
  {
    name: 'Data & ML',
    skills: ['Scikit-learn', 'Python', 'PCA', 'Statistical Analysis', 'Data Viz'],
    color: 'amber',
  },
  {
    name: 'Soft Skills',
    skills: ['System Design', 'Performance Optimization', 'Code Review', 'Architecture'],
    color: 'green',
  },
];

const colorClasses: Record<string, string> = {
  purple: 'bg-purple-500/20 text-purple-300 border-purple-500/50',
  pink: 'bg-pink-500/20 text-pink-300 border-pink-500/50',
  red: 'bg-red-500/20 text-red-300 border-red-500/50',
  cyan: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/50',
  amber: 'bg-amber-500/20 text-amber-300 border-amber-500/50',
  green: 'bg-green-500/20 text-green-300 border-green-500/50',
};

export default function Skills() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="skills" ref={ref} className="relative py-20 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className={`mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="text-xs uppercase tracking-widest text-purple-400 glow-text">Expertise</span>
          <h2 className="text-4xl sm:text-5xl font-black mt-2 text-white">Skills & Technologies</h2>
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className={`transition-all duration-700 ${
                inView
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="glass p-6 rounded-xl hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 h-full">
                {/* Category title */}
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full ${colorClasses[category.color].split(' ')[0]}`}></span>
                  {category.name}
                </h3>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-3 py-1 rounded-full text-xs font-medium border transition-all duration-300 hover:scale-105 ${colorClasses[category.color]}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
