"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "../utils/animation";

const projects = [
  {
    title: "Restaurant Management System",
    tech: "Node.js, Next.js, backendless",
    description:
      "Built frontend and UI using Next.js and Tailwind CSS, implemented Backendless for serverless database and API management, integrated real-time data handling along with authentication, and optimized performance as well as responsive design to ensure smooth usage across all devices.",
    result:
      "Improved efficiency and reduced manual errors in restaurant workflows.",
  },
  {
    title: "Event Management System",
    tech: "Node.js, Next.js, express.js, prisma ORM, PostgreSQL, railway",
    description:
      "EventKu is an event management web application developed to make it easier for users to create, manage, and participate in various online events. This application is built using Next.js for the frontend with a responsive design based on Tailwind CSS, and is integrated with Backendless as a serverless backend for database management, user authentication, and APIs. EventKu supports features such as event creation, attendee registration, real-time event data management, and an optimal user experience across various devices.",
    result:
      "Simplify online event management and registration with an efficient and real-time system, making it faster, more structured, and easier to use.",
  },
  {
    title: "Portfolio Website",
    tech: "Next.js, Tailwind CSS",
    description:
      "A personal portfolio website to showcase projects, skills, and contact information.",
    result:
      "Improved personal branding and visibility to recruiters.",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="relative py-20 px-6 z-10">
      <div className="max-w-6xl mx-auto text-center">

        {/* Title */}
        <motion.h2
          variants={fadeInUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold mb-10 text-white drop-shadow-lg"
        >
          My Portfolio
        </motion.h2>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">

          {projects.map((project, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="bg-slate-900/80 backdrop-blur-sm p-6 rounded-lg border border-blue-500/30 shadow-lg shadow-blue-500/10 text-left hover:border-blue-400/60 transition-all duration-300"
            >
              {/* Title */}
              <h3 className="text-xl font-semibold mb-2 text-blue-400">
                {project.title}
              </h3>

              {/* Tech */}
              <p className="text-sm text-blue-200/70 mb-2 font-medium">
                {project.tech}
              </p>

              {/* Description */}
              <p className="text-gray-300 text-sm mb-3 leading-relaxed">
                {project.description}
              </p>

              {/* Result */}
              <p className="text-gray-400 text-xs mb-4 italic">
                 {project.result}
              </p>

              {/* ✅ Buttons section sudah dihapus */}
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}