import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["C", "C++", "Python", "Java", "JavaScript"]
  },
  {
    title: "Frameworks & Development",
    skills: ["React", "HTML/CSS", "Node.js", "Git", "Tailwind CSS"]
  },
  {
    title: "Positions of Responsibility",
    skills: ["Dramatics Committee", "Enactus R&D Dept"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0 }
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 md:px-12 relative z-10">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-white flex items-center justify-end gap-4 text-right">
            <div className="h-[1px] bg-white/10 flex-grow mr-4 md:mr-8" />
            Skills & Technologies <span className="text-primary tracking-tight">.02</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {skillCategories.map((category, idx) => (
              <motion.div 
                key={idx}
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className="glass p-8 rounded-3xl border border-white/5 hover:border-white/10 transition-colors duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-surfaceLight flex items-center justify-center mb-6 border border-white/10 text-accent font-bold text-xl">
                  {`0${idx + 1}`}
                </div>
                <h3 className="text-2xl font-bold text-white mb-6 tracking-tight">{category.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, sIdx) => (
                    <motion.div
                      variants={itemVariants}
                      key={sIdx}
                      className="px-4 py-2 rounded-lg bg-surfaceLight/50 border border-white/10 text-sm font-medium text-textSecondary hover:text-white hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
