"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animation";

export default function AboutMe() {
  return (
    <section id="about" className="relative py-20 px-6 z-10">
      <div className="max-w-5xl mx-auto text-center">

        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-6 text-white drop-shadow-lg"
        >
          About Me
        </motion.h2>
<motion.div
  variants={fadeInUp}
  initial="hidden"
  whileInView="show"
  viewport={{ once: true }}
  transition={{ delay: 0.2 }}
  className="max-w-3xl mx-auto bg-slate-900/60 backdrop-blur-md border border-blue-500/30 rounded-xl p-6 shadow-lg shadow-blue-500/10 hover:border-blue-400/50 transition-all duration-300 mb-10" 
>
  {/* Container Flex: Foto & Teks */}
  <div className="flex flex-col md:flex-row items-center gap-6">
    
    {/* Bagian Foto */}
    <div className="w-32 h-32 md:w-40 md:h-40 shrink-0 rounded-full overflow-hidden border-2 border-blue-400/40 shadow-[0_0_15px_rgba(59,130,246,0.4)]">
      <img 
        src="/fatih-ganteng.jpeg" 
        alt="Fatih Afifurrahman" 
        className="w-full h-full object-cover"
      />
    </div>

    {/* Bagian Teks */}
    <p className="text-gray-200 text-lg leading-relaxed text-center md:text-left flex-1">
      I am an Information Technology student specializing in web development and cybersecurity. I focus on building scalable and efficient full-stack applications, while continuously exploring modern technologies to enhance my technical skills and problem-solving abilities.
    </p>

  </div>
</motion.div>

{/* Grid di bawahnya sekarang tidak akan menempel */}
<div className="grid md:grid-cols-3 gap-6">
   {/* ... Kartu Background, Skills, Values ... */}
</div>
        <div className="grid md:grid-cols-3 gap-6">

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-lg border border-blue-500/30"
          >
            <h3 className="text-xl font-semibold mb-2 text-blue-400">
              Background
            </h3>
            <p className="text-gray-300 text-sm">
              Information Technology student focused on building real-world web applications.
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-lg border border-blue-500/30"
          >
            <h3 className="text-xl font-semibold mb-2 text-blue-400">
              Core Skills
            </h3>
            <p className="text-gray-300 text-sm">
              JavaScript, React, Next.js, Node.js, Express, Prisma
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-lg border border-blue-500/30"
          >
            <h3 className="text-xl font-semibold mb-2 text-blue-400">
              Values
            </h3>
            <p className="text-gray-300 text-sm">
              Discipline, consistency, problem-solving, and continuous learning.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}