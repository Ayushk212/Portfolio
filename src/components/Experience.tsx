import { motion } from 'framer-motion';

const experienceData = [
  {
    role: "B.Tech in Computer Science & Engineering",
    company: "MNNIT Allahabad",
    period: "2024 - 2028 (Expected)",
    description: "Pursuing my undergraduate degree with a focus on core computer science subjects, data structures, algorithms, and application development. Passionate about building impactful software."
  },
  {
    role: "Higher Education (Class XII)",
    company: "Senior Secondary",
    period: "Graduated",
    description: "Completed higher secondary education with a rigorous focus on sciences and mathematics, achieving an outstanding score of 93.6% overall."
  },
  {
    role: "High School (Class X)",
    company: "Secondary Education",
    period: "Graduated",
    description: "Built a strong academic foundation across all core subjects, securing an excellent score of 90.8% overall."
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 relative z-10 w-full overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-20 text-white flex items-center justify-end gap-4 text-right">
            <div className="h-[1px] bg-white/10 flex-grow mr-4 md:mr-8" />
            Experience & Education <span className="text-primary tracking-tight">.04</span>
          </h2>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-[2px] before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">
            {experienceData.map((item, idx) => (
              <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                
                {/* Timeline dot */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-surfaceLight shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_4px_rgba(59,130,246,0.1)] group-hover:border-primary group-hover:scale-110 transition-all duration-300 z-10">
                  <span className="w-3 h-3 bg-primary rounded-full"></span>
                </div>
                
                {/* Content Card */}
                <motion.div 
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass p-6 rounded-2xl border border-white/5 group-hover:border-white/10 transition-colors"
                >
                  <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-4 gap-2">
                    <h3 className="text-xl font-bold text-white tracking-tight">{item.role}</h3>
                    <span className="text-primary text-sm font-medium xl:mt-0">{item.period}</span>
                  </div>
                  <h4 className="text-lg text-textSecondary font-medium mb-4">{item.company}</h4>
                  <p className="text-textSecondary leading-relaxed text-sm">
                    {item.description}
                  </p>
                </motion.div>

              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
