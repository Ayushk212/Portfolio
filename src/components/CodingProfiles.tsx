import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SiLeetcode, SiCodechef, SiCodeforces, SiGeeksforgeeks } from 'react-icons/si';
import { HiOutlineExternalLink } from 'react-icons/hi';

// Update these usernames perfectly
const LEETCODE_USERNAME = "Ayush_k212";
const CODECHEF_USERNAME = "relax_tale_20";
const CODEFORCES_USERNAME = "Ayush_0212";
const GFG_USERNAME = "ayushkumzwr5";

// Manually updated stats (Public APIs fail frequently due to rate limits)
// Update these directly
const LEETCODE_SOLVED = "210";
const LEETCODE_RATING = "1500"; 
const CODECHEF_SOLVED = "200+"; 
const CODECHEF_RATING = "1400"; 
const GFG_SOLVED = "150+"; 
const GFG_RATING = "Top 5%"; 

const CodingProfiles = () => {
  const [cfData, setCfData] = useState({ rank: "Loading...", rating: "Loading..." });

  useEffect(() => {
    // Codeforces is the only platform with a reliable official public API
    fetch(`https://codeforces.com/api/user.info?handles=${CODEFORCES_USERNAME}`)
      .then(res => res.json())
      .then(data => {
        if (data.status === "OK" && data.result.length > 0) {
          const user = data.result[0];
          setCfData({
            rank: user.maxRating ? user.maxRating.toString() : "Unrated",
            rating: user.rating ? user.rating.toString() : "Unrated"
          });
        } else {
          setCfData({ rank: "Not Found", rating: "N/A" });
        }
      })
      .catch(() => setCfData({ rank: "API Error", rating: "API Error" }));
  }, []);

  const profiles = [
    {
      name: "LeetCode",
      icon: <SiLeetcode className="text-4xl text-[#FFA116]" />,
      link: `https://leetcode.com/u/${LEETCODE_USERNAME}/`,
      description: "Solving algorithmic challenges and mastering core data structures.",
      metrics: [
        { label: "Problems Solved", value: LEETCODE_SOLVED },
        { label: "Contest Rating", value: LEETCODE_RATING }
      ]
    },
    {
      name: "GeeksforGeeks",
      icon: <SiGeeksforgeeks className="text-4xl text-[#2F8D46]" />,
      link: `https://auth.geeksforgeeks.org/user/${GFG_USERNAME}/`,
      description: "Practicing interview specific problems and computer science fundamentals.",
      metrics: [
        { label: "Problems Solved", value: GFG_SOLVED },
        { label: "Coding Score", value: GFG_RATING }
      ]
    },
    {
      name: "CodeChef",
      icon: <SiCodechef className="text-4xl text-[#5B4638]" />,
      link: `https://www.codechef.com/users/${CODECHEF_USERNAME}`, 
      description: "Participating in rated contests and improving logic speed.",
      metrics: [
        { label: "Questions Solved", value: CODECHEF_SOLVED },
        { label: "Current Rating", value: CODECHEF_RATING }
      ]
    },
    {
      name: "Codeforces",
      icon: <SiCodeforces className="text-4xl text-[#1F8ACB]" />,
      link: `https://codeforces.com/profile/${CODEFORCES_USERNAME}`,
      description: "Competing in global rounds for advanced dynamic programming.",
      metrics: [
        { label: "Max Rating", value: cfData.rank },
        { label: "Current Rating", value: cfData.rating }
      ]
    }
  ];

  return (
    <section id="coding" className="py-24 px-6 md:px-12 relative z-10 w-full">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-white flex items-center justify-end gap-4 text-right">
            <div className="h-[1px] bg-white/10 flex-grow mr-4 md:mr-8" />
            Competitive Programming <span className="text-primary tracking-tight">.03</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {profiles.map((profile, idx) => (
              <motion.a
                href={profile.link}
                target="_blank"
                rel="noreferrer"
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group block relative glass rounded-2xl p-8 border border-white/5 hover:border-primary/30 transition-colors duration-500 overflow-hidden"
              >
                {/* Glowing Hover Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="flex justify-between items-start mb-6 relative z-10">
                  <div className="p-4 rounded-xl bg-surfaceLight border border-white/5 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    {profile.icon}
                  </div>
                  <HiOutlineExternalLink className="text-2xl text-textSecondary group-hover:text-primary transition-colors" />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3 relative z-10 group-hover:text-primary transition-colors">
                  {profile.name}
                </h3>

                <p className="text-textSecondary leading-relaxed mb-8 relative z-10 text-sm h-10">
                  {profile.description}
                </p>
                
                {/* Metrics Grid */}
                <div className="grid grid-cols-2 gap-4 relative z-10 p-5 rounded-xl bg-surfaceLight/50 border border-white/5 shadow-inner">
                  {profile.metrics.map((metric, mIdx) => (
                     <div key={mIdx} className="flex flex-col">
                        <span className="text-xs text-textSecondary font-semibold mb-1 uppercase tracking-wider">{metric.label}</span>
                        <span className={`font-bold tracking-tight text-lg ${metric.value.includes('Loading') || metric.value.includes('API Error') ? 'text-red-400' : 'text-white'}`}>
                          {metric.value}
                        </span>
                     </div>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CodingProfiles;
