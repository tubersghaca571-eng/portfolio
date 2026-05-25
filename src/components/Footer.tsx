import { motion } from 'framer-motion';
import { Heart, ArrowUp, Code2, Gamepad2, MessageCircle, Phone } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { 
      name: 'Discord', 
      icon: MessageCircle, 
      href: 'https://dc.klitikcraft.biz.id',
      color: 'hover:bg-[#5865F2] hover:text-white',
    },
    { 
      name: 'WhatsApp', 
      icon: Phone, 
      href: 'https://wa.klitikcraft.biz.id',
      color: 'hover:bg-[#25D366] hover:text-white',
    },
  ];

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800">
      {/* Top wave decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-500 rounded-lg blur-lg opacity-50" />
                <div className="relative bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 rounded-lg">
                  <Code2 className="w-6 h-6 text-white" />
                </div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
                VINZ
              </span>
            </div>
            <p className="text-slate-400 mb-6 max-w-md leading-relaxed">
              Full-stack developer and Minecraft game developer passionate about creating 
              exceptional digital experiences. Let's build something amazing together!
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3 bg-slate-800 text-slate-400 rounded-xl transition-all ${social.color}`}
                  title={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-white font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-slate-400 hover:text-blue-400 transition-colors flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-blue-400 group-hover:w-4 transition-all" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-white font-semibold mb-6">Get In Touch</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://dc.klitikcraft.biz.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-[#5865F2] transition-colors flex items-center gap-3"
                >
                  <MessageCircle className="w-5 h-5" />
                  Discord Server
                </a>
              </li>
              <li>
                <a
                  href="https://wa.klitikcraft.biz.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-[#25D366] transition-colors flex items-center gap-3"
                >
                  <Phone className="w-5 h-5" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-slate-400 hover:text-purple-400 transition-colors flex items-center gap-3"
                >
                  <Gamepad2 className="w-5 h-5" />
                  KLITIKCRAFT
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="text-slate-500 flex items-center gap-1"
          >
            © {currentYear} Vinz. Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> and lots of coffee
          </motion.p>

          <motion.button
            onClick={scrollToTop}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="p-3 bg-slate-800 text-slate-400 rounded-xl hover:bg-blue-600 hover:text-white transition-all"
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
