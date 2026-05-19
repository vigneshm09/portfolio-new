"use client";

import { motion } from "framer-motion";
import { ExternalLink, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Link from "next/link";

const projects = [
  {
    title: "PGMS Management System",
    description: "A full-stack web-based management system developed to streamline workflows, manage records efficiently, and provide a secure, responsive user experience with modern frontend and backend architecture.",
    tech: ["React", "Vite", "Tailwind CSS", "FastAPI", "MongoDB"],
    features: ["Role-based Auth", "Image/QR Uploads", "ID/Payment Proofs"],
    github: "https://github.com/vigneshm09/pgms",
    live: "https://pgms-jzfk.onrender.com/",
    color: "from-[#FF5A1F] to-[#FF8C42]"
  },
  {
    title: "AI Study Planner",
    description: "An AI-powered study planning application that helps students organize schedules, manage tasks, and improve productivity with smart planning features.",
    tech: ["HTML/CSS/JS", "n8n", "OpenAI API", "Google Sheets"],
    features: ["AI Integration", "Workflow Automation", "Task Management"],
    github: "https://github.com/vigneshm09/AI-STUDY-PLANNER",
    live: "https://vigneshm09.github.io/AI-STUDY-PLANNER/",
    color: "from-[#00E5FF] to-[#007AFF]"
  },
  {
    title: "PDF to Word Converter",
    description: "A web-based file conversion tool that allows users to convert PDF documents into editable Word files through a simple and user-friendly interface.",
    tech: ["Python", "FastAPI", "HTML", "CSS", "JavaScript"],
    features: ["File Upload", "Conversion Engine", "Responsive UI"],
    github: "https://github.com/vigneshm09/UFileConverter",
    live: "#",
    color: "from-[#9D4EDD] to-[#E0AAFF]"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-brand-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative rounded-3xl overflow-hidden glass hover:-translate-y-2 transition-transform duration-500"
            >
              {/* Top Accent Gradient */}
              <div className={`h-2 w-full bg-gradient-to-r ${project.color}`} />
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${project.color} bg-opacity-10 text-white shadow-lg`}>
                    <Layers className="w-6 h-6" />
                  </div>
                  <div className="flex gap-3">
                    {project.github && (
                      <Link href={project.github} target="_blank" className="text-foreground/50 hover:text-white transition-colors">
                        <FaGithub className="w-5 h-5" />
                      </Link>
                    )}
                    {project.live !== "#" && (
                      <Link href={project.live} target="_blank" className="text-foreground/50 hover:text-white transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </Link>
                    )}
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-foreground/70 text-sm mb-6 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/50 mb-3">Key Features</h4>
                  <ul className="text-sm text-foreground/80 space-y-2">
                    {project.features.map(feature => (
                      <li key={feature} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground/50 mb-3">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-foreground/90">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
