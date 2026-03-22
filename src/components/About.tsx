import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 relative z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-12 text-white flex items-center gap-4">
            <span className="text-primary tracking-tight">01.</span> About Me
            <div className="h-[1px] bg-white/10 flex-grow ml-4 md:ml-8" />
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
            <div className="md:col-span-2 space-y-6 text-textSecondary text-lg leading-relaxed">
              <p>
                I am a B.Tech Computer Science student at MNNIT Allahabad with a keen interest in building scalable, 
                high-performance web applications. I bridge the gap between complex technical 
                requirements and seamless user experiences.
              </p>
              <p>
                My approach is pragmatic: identify the core problem, design a sustainable 
                architecture, and execute with precision. I continuously refine my workflows 
                and stay adaptable, ensuring I bring immediate value to any engineering team.
              </p>
              <p>
                Whether it's optimizing frontend rendering flows or architecting resilient 
                backend services, I thrive on learning new technologies and delivering code that is reliable, maintainable, 
                and demonstrably impactful.
              </p>
            </div>
            
            <div className="md:col-span-1 glass p-8 rounded-2xl border border-white/5 relative group overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/20 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 group-hover:bg-accent/20 transition-all duration-500" />
              <h3 className="text-2xl font-bold text-white mb-6 relative z-10 flex items-center gap-3">
                <span className="text-primary">✦</span> Mindset
              </h3>
              <ul className="space-y-5 text-textSecondary relative z-10 font-medium">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                  <span className="leading-snug">Solid, problem-first engineering approach</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0 shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
                  <span className="leading-snug">Clean, highly maintainable, & modular code</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                  <span className="leading-snug">Performance & system architecture obsessed</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0 shadow-[0_0_10px_rgba(139,92,246,0.8)]" />
                  <span className="leading-snug">Rapidly adaptable to new tech & environments</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
