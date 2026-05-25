import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { User, Target, Zap, Award } from 'lucide-react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const features = [
    {
      icon: Code2,
      title: 'Web Development',
      desc: 'Full-stack development with modern technologies',
    },
    {
      icon: Gamepad2,
      title: 'Game Development',
      desc: 'Minecraft server development & custom plugins',
    },
    {
      icon: Zap,
      title: 'Performance',
      desc: 'Server optimization & efficient solutions',
    },
    {
      icon: Target,
      title: 'Precision',
      desc: 'Attention to detail in every project',
    },
  ];

  return (
    <section id="about" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-950/30 to-transparent" />

      <div ref={ref} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, type: 'spring' }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-6"
            >
              <User className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-300">About Me</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl font-bold mb-6"
            >
              <span className="text-white">Passionate </span>
              <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                Developer
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
              className="space-y-4 text-slate-400 text-lg leading-relaxed"
            >
              <p>
                Hello! I'm <span className="text-white font-semibold">Vinz</span>, a passionate developer 
                specializing in both web and game development. With expertise in creating immersive 
                digital experiences, I bring ideas to life through code.
              </p>
              <p>
                As the founder of <span className="text-blue-400 font-semibold">KLITIKCRAFT</span>, 
                I've built a thriving Minecraft server community, developing custom plugins and 
                optimizing server performance to deliver the best gaming experience.
              </p>
              <p>
                My journey in development has equipped me with a diverse skill set, from frontend 
                interfaces to backend systems, always striving for excellence in every project.
              </p>
            </motion.div>

            {/* Achievement badges */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              {['Problem Solver', 'Creative Thinker', 'Team Player', 'Fast Learner'].map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.8 + i * 0.1, type: 'spring' }}
                  className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-full text-sm text-slate-300"
                >
                  {badge}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Content - Feature Cards */}
          <div className="grid grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ 
                  opacity: 0, 
                  x: index % 2 === 0 ? 100 : -100,
                  y: index < 2 ? -50 : 50 
                }}
                animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
                transition={{ 
                  duration: 0.6, 
                  delay: 0.3 + index * 0.15,
                  type: 'spring'
                }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="group p-6 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-2xl hover:border-blue-500/50 transition-all cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-blue-500/30 transition-shadow"
                >
                  <feature.icon className="w-6 h-6 text-white" />
                </motion.div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-sm text-slate-400">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// Import missing icons
import { Code2, Gamepad2 } from 'lucide-react';

export default About;
