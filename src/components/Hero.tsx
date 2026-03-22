import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-scroll';
import { HiArrowRight } from 'react-icons/hi';
import { SiReact, SiPython, SiCplusplus } from 'react-icons/si';

const Hero = () => {
  const { scrollY } = useScroll();
  const titleY = useTransform(scrollY, [0, 500], [0, -120]);
  const titleScale = useTransform(scrollY, [0, 500], [1, 0.8]);
  const titleOpacity = useTransform(scrollY, [0, 400], [1, 0.1]);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 md:px-12 relative overflow-hidden">
      {/* Background radial gradient specifically for hero focus */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Floating Elements */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-[10%] md:left-[20%] w-16 h-16 rounded-2xl glass flex items-center justify-center text-primary text-3xl opacity-50 hidden md:flex cursor-default shadow-lg"
      >
        <SiReact />
      </motion.div>
      <motion.div 
        animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-1/4 right-[10%] md:right-[15%] w-20 h-20 rounded-3xl glass flex items-center justify-center text-[#8b5cf6] text-5xl opacity-40 hidden md:flex cursor-default shadow-xl"
      >
        <SiPython />
      </motion.div>
      <motion.div 
        animate={{ y: [0, -15, 0], rotate: [0, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-1/3 right-[20%] w-12 h-12 rounded-xl glass flex items-center justify-center text-white text-2xl opacity-30 hidden md:flex cursor-default shadow-md"
      >
        <SiCplusplus />
      </motion.div>

      <div className="max-w-5xl mx-auto w-full flex flex-col items-center justify-center text-center z-10 pt-20">
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center space-y-8 tracking-tight"
        >
          <div className="inline-block">
            <span className="glass px-5 py-2 rounded-full text-sm font-medium text-textSecondary tracking-widest uppercase shadow-lg shadow-black/20">
              Computer Science Student
            </span>
          </div>
          
          <motion.h1 
            style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}
            className="text-5xl md:text-[8.5rem] font-extrabold tracking-tighter leading-none cursor-default whitespace-nowrap flex flex-row items-center gap-4 md:gap-7"
          >
            <span className="text-white drop-shadow-2xl">AYUSH</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-accent animate-gradient-x drop-shadow-[0_0_30px_rgba(139,92,246,0.6)] filter">
              KUMAR
            </span>
          </motion.h1>
          
          <p className="text-lg md:text-2xl text-textSecondary font-light leading-relaxed max-w-2xl mt-4">
            Passionate about engineering modern, high-performance web applications and continuously learning new technologies.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-10">
            <Link to="projects" smooth={true} duration={500} offset={-80}>
              <button className="group relative px-10 py-5 bg-primary text-white font-medium text-lg rounded-xl overflow-hidden flex items-center justify-center gap-3 hover:scale-105 transition-all duration-300 shadow-[0_0_40px_rgba(59,130,246,0.4)] hover:shadow-[0_0_60px_rgba(59,130,246,0.6)] cursor-pointer">
                <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative">View Works</span>
                <HiArrowRight className="text-xl group-hover:translate-x-1 transition-transform relative" />
              </button>
            </Link>
            
            <Link to="contact" smooth={true} duration={500} offset={-80}>
              <button className="px-10 py-5 bg-surfaceLight border border-white/10 hover:bg-surfaceLight/80 text-textPrimary text-lg font-medium rounded-xl transition-all duration-300 hover:border-white/30 cursor-pointer">
                Contact Me
              </button>
            </Link>
          </div>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce text-textSecondary"
      >
        <span className="text-xs uppercase tracking-widest font-medium mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-textSecondary to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
