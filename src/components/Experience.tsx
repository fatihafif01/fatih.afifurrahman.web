"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animation";

const experiences = [
  {
    role: "Full-Stack Developer (Academic Project)",
    company: "DineNow",
    date: "2025",
    description:
      "Developed a restaurant management system to handle orders, menus, and customer data.",
    points: [
      "Built frontend & UI using Next.js and Tailwind CSS",
      "Implemented Backendless for serverless database & API management",
      "Integrated real-time data handling & authentication",
      "Optimized performance and responsive design for all devices",
    ],
  },
  {
    role: "Full-Stack Developer (Academic Project)",
    company: "EventKu",
    date: "2025",
    description:
      "Created an event management system to facilitate online event creation, management, and participation.",
    points: [
      "An event management web application for creating, managing, and participating in online events.",
      "Built using Next.js for the frontend with a responsive Tailwind CSS design.",
      "Backend using Express.js for the REST API.",
      "Using Prisma ORM for database management.",
      "Deployed on Railway for easy hosting and scalability.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-20 px-6 z-10">
      <div className="max-w-4xl mx-auto">

        {/* Title */}
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-12 text-center text-white drop-shadow-lg"
        >
          Experience
        </motion.h2>

        {/* Timeline */}
        <div className="relative border-l border-blue-500/30 pl-4">

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="mb-10 ml-6"
            >
              {/* Bullet dengan Glow Biru */}
              <span className="absolute w-3 h-3 bg-blue-500 rounded-full -left-1.75 mt-2 shadow-[0_0_8px_rgba(59,130,246,0.8)]"></span>

              {/* Content Card (Glassmorphism) */}
              <div className="bg-slate-900/80 backdrop-blur-sm p-6 rounded-lg border border-blue-500/30 shadow-lg shadow-blue-500/10 hover:border-blue-400/60 transition-all duration-300">

                {/* Role */}
                <h3 className="text-xl font-semibold text-blue-400 mb-1">
                  {exp.role}
                </h3>

                {/* Company & Date */}
                <p className="text-sm text-blue-200/70 mb-3 font-medium">
                  {exp.company} • {exp.date}
                </p>

                {/* Description */}
                <p className="text-gray-300 text-sm mb-4 leading-relaxed">
                  {exp.description}
                </p>

                {/* Points */}
                <ul className="list-disc list-inside text-gray-400 text-sm space-y-1 marker:text-blue-400">
                  {exp.points.map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>

              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}