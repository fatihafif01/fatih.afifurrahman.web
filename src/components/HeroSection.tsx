"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animation";

export default function HeroSection() {
  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center z-10 bg-gradient-to-b from-slate-950 via-blue-950 to-slate-900"
    >
      <div className="max-w-6xl mx-auto px-6 w-full py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          
          <div className="text-center md:text-left">
            <motion.h1
              variants={fadeInUp}
              initial="hidden"
              animate="show"
              className="text-4xl md:text-6xl font-bold mb-4 text-white drop-shadow-lg"
            >
              Fatih Afifurrahman
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl mb-2 text-cyan-400 drop-shadow-md font-medium"
            >
              Full-Stack Web Developer
            </motion.p>

            <motion.p
              variants={fadeInUp}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.4 }}
              className="text-slate-300 mb-8 max-w-xl text-lg leading-relaxed"
            >
              Building scalable and high-performance web applications.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              initial="hidden"
              animate="show"
              transition={{ delay: 0.6 }}
              className="flex gap-4 justify-center md:justify-start"
            >
              <a 
                href="#portfolio" 
                className="bg-blue-500 hover:bg-blue-400 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 shadow-lg shadow-blue-500/30 hover:shadow-blue-400/50"
              >
                View Portfolio
              </a>
              <a 
                href="#contact" 
                className="border border-cyan-400/50 text-cyan-300 hover:bg-cyan-400/10 hover:border-cyan-400 px-8 py-3 rounded-lg font-semibold transition-all duration-300"
              >
                Contact Me
              </a>
            </motion.div>
          </div>

          <div className="hidden md:block" />
          
        </div>
      </div>
    </section>
  );
}