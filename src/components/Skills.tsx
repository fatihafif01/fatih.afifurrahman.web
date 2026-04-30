"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animation";

const skills = [
  {
    title: "Frontend",
    items: [
      { name: "React", level: 85 },
      { name: "Next.js", level: 80 },
      { name: "Tailwind CSS", level: 85 },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", level: 80 },
      { name: "Express.js", level: 75 },
      { name: "Prisma", level: 70 },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", level: 85 },
      { name: "Railway", level: 75 },
      { name: "Postman", level: 80 },
    ],
  },
];

export default function Skills() {
  return (
    <section 
      id="skills" 
      className="relative py-20 px-6 z-10"
    >
      <div className="max-w-6xl mx-auto text-center">

        {/* Title */}
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-10 text-white drop-shadow-lg"
        >
          My Skills
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {skills.map((category, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-900/80 backdrop-blur-sm p-6 rounded-lg border border-blue-500/30 shadow-lg shadow-blue-500/10"
            >
              <h3 className="text-xl font-semibold mb-4 text-blue-400">
                {category.title}
              </h3>

              {/* Skill List */}
              <div className="space-y-4 text-left">
                {category.items.map((skill, idx) => (
                  <div key={idx}>
                    
                    {/* Label */}
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-200">{skill.name}</span>
                      <span className="text-blue-300 font-medium">{skill.level}%</span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-slate-700/50 h-2 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        viewport={{ once: true }}
                        className="h-full bg-linear-to-r from-blue-500 to-pink-500 rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                      />
                    </div>

                  </div>
                ))}
              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}