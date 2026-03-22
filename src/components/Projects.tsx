import { motion } from 'framer-motion';
import { HiOutlineExternalLink } from 'react-icons/hi';
import { FiGithub } from 'react-icons/fi';

const projects = [
  {
    title: "CureVerse",
    description: "A web-based application designed to help users efficiently remember and manage their daily medications.",
    tech: ["JavaScript", "HTML/CSS", "React"],
    github: "https://github.com/Ayushk212",
    demo: "#"
  },
  {
    title: "Nyaay AI",
    description: "An AI-powered legal assistance platform integrating multiple machine learning models to analyze documents, simplify legal language, and provide intelligent support for various legal problems.",
    tech: ["Python", "Machine Learning", "JavaScript"],
    github: "https://github.com/Ayushk212",
    demo: "#"
  },
  {
    title: "Project Alpha (Coming Soon)",
    description: "An upcoming full-stack application designed to process real-time data efficiently. Currently in the architectural design phase with a focus on high availability.",
    tech: ["TypeScript", "Next.js", "AWS"],
    github: "#",
    demo: "#"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 md:px-12 relative z-10 w-full">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-white flex items-center gap-4">
            <span className="text-primary tracking-tight">03.</span> Featured Projects
            <div className="h-[1px] bg-white/10 flex-grow ml-4 md:ml-8" />
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {projects.map((project, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group relative glass rounded-2xl p-8 border border-white/5 hover:border-primary/30 transition-colors duration-500 overflow-hidden flex flex-col h-full"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex justify-between items-center mb-8 relative z-10">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl font-bold">
                    {`P`}{idx+1}
                  </div>
                  <div className="flex gap-4">
                    <a href={project.github} target="_blank" rel="noreferrer" className="text-textSecondary hover:text-white transition-colors">
                      <FiGithub className="text-2xl" />
                    </a>
                    <a href={project.demo} target="_blank" rel="noreferrer" className="text-textSecondary hover:text-primary transition-colors">
                      <HiOutlineExternalLink className="text-2xl" />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 relative z-10 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-textSecondary leading-relaxed mb-8 flex-grow relative z-10">
                  {project.description}
                </p>
                
                <ul className="flex flex-wrap gap-3 text-sm font-medium text-textSecondary relative z-10 mt-auto">
                  {project.tech.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
