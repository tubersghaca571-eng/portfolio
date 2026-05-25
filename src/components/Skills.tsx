import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Code2, Terminal, Database, Globe, 
  Server, Cpu, Layers, GitBranch,
  Palette, Braces, FileCode, Box
} from 'lucide-react';

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      title: 'Frontend',
      icon: Palette,
      color: 'from-pink-500 to-rose-500',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'TypeScript'],
    },
    {
      title: 'Backend',
      icon: Server,
      color: 'from-blue-500 to-cyan-500',
      skills: ['Node.js', 'Python', 'Java', 'REST APIs', 'GraphQL', 'Express'],
    },
    {
      title: 'Database',
      icon: Database,
      color: 'from-green-500 to-emerald-500',
      skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Firebase'],
    },
    {
      title: 'Game Dev',
      icon: Box,
      color: 'from-purple-500 to-indigo-500',
      skills: ['Minecraft Plugins', 'Server Optimization', 'Java', 'Spigot API', 'PaperMC'],
    },
    {
      title: 'Tools',
      icon: Terminal,
      color: 'from-orange-500 to-amber-500',
      skills: ['Git', 'GitHub', 'VS Code', 'Docker', 'Linux', 'Vim'],
    },
    {
      title: 'Other',
      icon: Layers,
      color: 'from-teal-500 to-cyan-500',
      skills: ['Problem Solving', 'System Design', 'Performance Tuning', 'Debugging'],
    },
  ];

  const techStack = [
    { name: 'HTML', icon: FileCode, color: '#E34F26' },
    { name: 'CSS', icon: Palette, color: '#1572B6' },
    { name: 'JavaScript', icon: Braces, color: '#F7DF1E' },
    { name: 'Python', icon: Terminal, color: '#3776AB' },
    { name: 'Java', icon: Coffee, color: '#007396' },
    { name: 'Node.js', icon: Server, color: '#339933' },
    { name: 'Git', icon: GitBranch, color: '#F05032' },
    { name: 'React', icon: Globe, color: '#61DAFB' },
  ];

  return (
    <section id="skills" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-[150px]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6"
          >
            <Cpu className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">My Expertise</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl font-bold mb-6"
          >
            <span className="text-white">Technical </span>
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Skills
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            A comprehensive toolkit built through years of hands-on development experience
            across web and game development projects.
          </motion.p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ 
                opacity: 0, 
                x: index % 3 === 0 ? -100 : index % 3 === 2 ? 100 : 0,
                y: index < 3 ? -50 : 50 
              }}
              animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
              transition={{ 
                duration: 0.6, 
                delay: 0.3 + index * 0.1,
                type: 'spring'
              }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative p-6 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all"
            >
              {/* Gradient bg on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
              
              <div className="relative">
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${category.color} mb-4`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-4">{category.title}</h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.5 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: 0.5 + index * 0.1 + i * 0.05 }}
                      whileHover={{ scale: 1.1 }}
                      className="px-3 py-1 text-sm bg-slate-700/50 text-slate-300 rounded-full border border-slate-600 hover:border-blue-500/50 hover:text-white transition-colors"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tech Stack Marquee */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="relative"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-semibold text-white">Tech Stack</h3>
          </div>

          <div className="relative overflow-hidden">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10" />

            <motion.div
              animate={{ x: [0, -1000] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="flex gap-8"
            >
              {[...techStack, ...techStack, ...techStack].map((tech, index) => (
                <motion.div
                  key={`${tech.name}-${index}`}
                  whileHover={{ scale: 1.2, y: -5 }}
                  className="flex-shrink-0 flex flex-col items-center gap-3 p-6 bg-slate-800/50 rounded-2xl border border-slate-700/50 hover:border-blue-500/30 transition-all cursor-pointer"
                >
                  <tech.icon className="w-10 h-10" style={{ color: tech.color }} />
                  <span className="text-sm text-slate-300 whitespace-nowrap">{tech.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Import missing icon
import { Coffee } from 'lucide-react';

export default Skills;
