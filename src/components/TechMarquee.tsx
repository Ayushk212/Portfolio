import { SiCplusplus, SiPython, SiJavascript, SiReact, SiNodedotjs, SiTailwindcss, SiGit, SiDocker, SiHtml5, SiCss, SiFramer } from 'react-icons/si';

const techs = [
  { icon: <SiCplusplus />, name: "C++" },
  { icon: <SiPython />, name: "Python" },
  { icon: <SiJavascript />, name: "JavaScript" },
  { icon: <SiReact />, name: "React" },
  { icon: <SiNodedotjs />, name: "Node.js" },
  { icon: <SiTailwindcss />, name: "Tailwind" },
  { icon: <SiGit />, name: "Git" },
  { icon: <SiHtml5 />, name: "HTML" },
  { icon: <SiCss />, name: "CSS" },
  { icon: <SiDocker />, name: "Docker" },
  { icon: <SiFramer />, name: "Framer Motion" },
];

const TechMarquee = () => {
  // Duplicate array significantly so the CSS animation looping `translateX(-50%)` has enough content to never show a gap
  const duplicatedTechs = [...techs, ...techs, ...techs, ...techs, ...techs];

  return (
    <div className="w-full relative py-12 border-y border-white/5 bg-surfaceLight/30 overflow-hidden flex pause-on-hover z-20">
      {/* Edge gradient masks for smooth fade in/out */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />
      
      <div className="flex animate-marquee items-center shrink-0">
        {duplicatedTechs.map((tech, idx) => (
          <div key={idx} className="flex items-center gap-3 px-8 text-textSecondary hover:text-white transition-colors duration-300 group cursor-default shrink-0">
            <span className="text-4xl filter group-hover:drop-shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all">
              {tech.icon}
            </span>
            <span className="text-2xl font-bold tracking-wider">{tech.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechMarquee;
