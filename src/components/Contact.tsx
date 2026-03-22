import { motion } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import { HiArrowRight } from 'react-icons/hi';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 relative z-10">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-primary font-medium tracking-widest mb-4">05. WHAT'S NEXT?</h2>
          <h3 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">Get In Touch</h3>
          
          <p className="text-lg text-textSecondary leading-relaxed mb-12 max-w-xl mx-auto">
            I'm currently open to new opportunities. Whether you have a question, a project proposal, 
            or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <a href="mailto:ayush.kumarr212@gmail.com">
            <button className="group relative px-10 py-5 bg-primary/10 text-primary font-medium rounded-lg overflow-hidden flex items-center justify-center gap-3 mx-auto border border-primary/30 hover:border-primary transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]">
              <span className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative text-lg">Say Hello</span>
              <HiArrowRight className="text-xl group-hover:translate-x-1 transition-transform relative" />
            </button>
          </a>

          <div className="flex items-center justify-center gap-8 mt-24">
            <a href="https://github.com/Ayushk212" target="_blank" rel="noreferrer" className="text-textSecondary hover:text-white hover:-translate-y-1 transition-all duration-300">
              <FiGithub className="text-3xl" />
            </a>
            <a href="https://www.linkedin.com/in/ayush-kumar-4251a8328/" target="_blank" rel="noreferrer" className="text-textSecondary hover:text-primary hover:-translate-y-1 transition-all duration-300">
              <FiLinkedin className="text-3xl" />
            </a>
            <a href="mailto:ayush.kumarr212@gmail.com" className="text-textSecondary hover:text-white hover:-translate-y-1 transition-all duration-300">
              <FiMail className="text-3xl" />
            </a>
          </div>
        </motion.div>
      </div>

      <div className="w-full text-center pb-8 border-t border-white/5 pt-8 mt-32">
        <p className="text-textSecondary text-sm font-light">
          Designed & Built by <span className="text-primary">Ayush Kumar</span>
        </p>
      </div>
    </section>
  );
};

export default Contact;
