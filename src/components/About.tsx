"use client";

import { motion } from "framer-motion";
import { User, Code2, Zap } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-brand-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-foreground/80 leading-relaxed font-light">
              I’m Vignesh, a passionate <span className="text-brand-primary font-medium">Web Developer and UI/UX Enthusiast</span> focused on building modern, responsive, and user-friendly websites.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed font-light">
              I enjoy transforming ideas into visually engaging digital experiences using clean design, smooth animations, and modern web technologies. I’m continuously learning and exploring new trends to create impactful and high-performance web applications.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div className="glass p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
              <Code2 className="w-10 h-10 text-brand-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Development</h3>
              <p className="text-foreground/60 text-sm">Building robust full-stack applications with React, Next.js & FastAPI.</p>
            </div>
            <div className="glass p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
              <Zap className="w-10 h-10 text-brand-secondary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Performance</h3>
              <p className="text-foreground/60 text-sm">Optimizing load times, smooth scrolling, and seamless transitions.</p>
            </div>
            <div className="glass p-6 rounded-2xl hover:-translate-y-2 transition-transform duration-300 sm:col-span-2">
              <User className="w-10 h-10 text-purple-400 mb-4" />
              <h3 className="text-xl font-semibold mb-2">User Experience</h3>
              <p className="text-foreground/60 text-sm">Crafting intuitive, accessible interfaces with modern UI/UX principles and interactive animations.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
