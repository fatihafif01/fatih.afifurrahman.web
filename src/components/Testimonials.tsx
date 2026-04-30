"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animation";

const testimonials = [
  {
    name: "Project Partner",
    role: "Team Member",
    message:
      "Fatih is a dedicated developer who consistently delivers high-quality work on time.",
    image: "/king-rian.jpeg",
  },
  {
    name: "Team Collaborator",
    role: "Frontend Developer",
    message:
      "Great problem-solving skills and strong understanding of full-stack development.",
    image: "/fikri.jpeg",
  },
  {
    name: "Classmate",
    role: "UI/UX Designer",
    message:
      "Very responsible and easy to work with. Communication is always clear and effective.",
    image: "/lutoy.jpeg",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-20 px-6 z-10">
      <div className="max-w-6xl mx-auto text-center">

        {/* Title */}
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-10 text-white drop-shadow-lg"
        >
          Testimonials
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-900/80 backdrop-blur-sm p-6 rounded-lg border border-blue-500/30 shadow-lg shadow-blue-500/10 hover:border-blue-400/60 transition-all duration-300"
            >
              {/* GAMBAR PROFIL (Di atas tulisan) */}
              <div className="flex justify-center mb-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 rounded-full object-cover border-2 border-blue-400/40 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                />
              </div>

              {/* Quote Icon */}
              <div className="text-3xl text-blue-500/30 mb-3">"</div>
              
              <p className="text-gray-200 italic mb-6 min-h-20">
                {item.message}
              </p>

              {/* Name */}
              <h3 className="text-blue-400 font-semibold text-lg">
                {item.name}
              </h3>

              {/* Role */}
              <p className="text-sm text-blue-200/70">
                {item.role}
              </p>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}