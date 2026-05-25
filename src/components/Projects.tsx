import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, Gamepad2, Users, Zap, Star } from 'lucide-react';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const projects = [
    {
      title: 'KLITIKCRAFT',
      subtitle: 'Minecraft Server',
      description: 'A feature-rich Minecraft server with custom plugins, optimized performance, and an engaged community. Built with custom Java plugins and server-side optimizations.',
      image: 'https://6a141f76086634e36999c2d4.imgix.net/file_00000000e038720ba146c02f83c9b867.png',
      icon: Gamepad2,
      color: 'from-purple-600 to-indigo-600',
      features: ['Custom Plugins', 'Server Optimization', 'Community Management'],
      stats: [
        { icon: Users, value: '1000+', label: 'Players' },
        { icon: Zap, value: '99.9%', label: 'Uptime' },
        { icon: Star, value: '4.9', label: 'Rating' },
      ],
      links: {
        discord: 'https://dc.klitikcraft.biz.id',
        whatsapp: 'https://wa.klitikcraft.biz.id',
      },
      tags: ['Java', 'Spigot API', 'MySQL', 'Linux'],
    },
    {
      title: 'Custom Plugin Suite',
      subtitle: 'Minecraft Development',
      description: 'A collection of custom Minecraft plugins designed to enhance gameplay experience, including economy systems, minigames, and administrative tools.',
      image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&auto=format&fit=crop',
      icon: Code2,
      color: 'from-blue-600 to-cyan-600',
      features: ['Economy System', 'Minigames', 'Admin Tools'],
      stats: [
        { icon: Box, value: '20+', label: 'Plugins' },
        { icon: Zap, value: '50K+', label: 'Downloads' },
        { icon: Star, value: '5.0', label: 'Rating' },
      ],
      links: {
        github: '#',
        demo: '#',
      },
      tags: ['Java', 'Maven', 'YAML', 'Redis'],
    },
    {
      title: 'Web Portfolio System',
      subtitle: 'Full Stack Development',
      description: 'A dynamic portfolio management system with CMS capabilities, allowing developers to showcase their work with beautiful, customizable templates.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop',
      icon: Globe,
      color: 'from-emerald-600 to-teal-600',
      features: ['CMS Integration', 'Custom Themes', 'Analytics'],
      stats: [
        { icon: Users, value: '500+', label: 'Users' },
        { icon: Zap, value: '100ms', label: 'Load Time' },
        { icon: Star, value: '4.8', label: 'Rating' },
      ],
      links: {
        github: '#',
        demo: '#',
      },
      tags: ['React', 'Node.js', 'MongoDB', 'Express'],
    },
  ];

  return (
    <section id="projects" className="relative py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-slate-950" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[200px]" />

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
            <Rocket className="w-4 h-4 text-blue-400" />
            <span className="text-sm text-blue-300">Featured Work</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="text-4xl sm:text-5xl font-bold mb-6"
          >
            <span className="text-white">My </span>
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Projects
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Showcasing my best work in web development and Minecraft game development.
            Each project represents my commitment to quality and innovation.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ 
                opacity: 0, 
                x: index % 2 === 0 ? -150 : 150,
                rotateY: index % 2 === 0 ? -15 : 15
              }}
              animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
              transition={{ 
                duration: 0.8, 
                delay: 0.3 + index * 0.2,
                type: 'spring'
              }}
              whileHover={{ scale: 1.02 }}
              className="group relative"
            >
              <div className={`grid lg:grid-cols-2 gap-8 p-8 bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 rounded-3xl overflow-hidden hover:border-blue-500/30 transition-all ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}>
                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-r ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                {/* Image */}
                <motion.div 
                  className={`relative overflow-hidden rounded-2xl ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 lg:h-full object-cover"
                  />
                  <div className={`absolute top-4 left-4 z-20 p-3 rounded-xl bg-gradient-to-r ${project.color}`}>
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                </motion.div>

                {/* Content */}
                <div className={`relative ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="mb-4">
                    <span className="text-sm text-blue-400 font-medium">{project.subtitle}</span>
                    <h3 className="text-3xl font-bold text-white mt-1">{project.title}</h3>
                  </div>

                  <p className="text-slate-400 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.features.map((feature) => (
                      <span key={feature} className="px-3 py-1 text-sm bg-slate-700/50 text-slate-300 rounded-full">
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex gap-6 mb-6">
                    {project.stats.map((stat) => (
                      <div key={stat.label} className="flex items-center gap-2">
                        <stat.icon className="w-4 h-4 text-blue-400" />
                        <span className="text-white font-semibold">{stat.value}</span>
                        <span className="text-slate-500 text-sm">{stat.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 text-xs bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    {project.links.discord && (
                      <motion.a
                        href={project.links.discord}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-6 py-3 bg-[#5865F2] text-white rounded-full font-medium hover:bg-[#4752C4] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        Discord
                      </motion.a>
                    )}
                    {project.links.whatsapp && (
                      <motion.a
                        href={project.links.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-6 py-3 bg-[#25D366] text-white rounded-full font-medium hover:bg-[#128C7E] transition-colors"
                      >
                        <Phone className="w-4 h-4" />
                        WhatsApp
                      </motion.a>
                    )}
                    {project.links.github && (
                      <motion.a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-6 py-3 bg-slate-700 text-white rounded-full font-medium hover:bg-slate-600 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        GitHub
                      </motion.a>
                    )}
                    {project.links.demo && (
                      <motion.a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full font-medium"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Import missing icons
import { Rocket, Code2, Globe, Box, MessageCircle, Phone } from 'lucide-react';

export default Projects;
