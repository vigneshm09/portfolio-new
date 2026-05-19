"use client";

import { motion } from "framer-motion";

const skills = [
  { category: "Languages", items: ["HTML", "CSS", "JavaScript", "Python"] },
  { category: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Vite"] },
  { category: "Backend", items: ["FastAPI", "REST APIs"] },
  { category: "Database", items: ["MongoDB Atlas"] },
  { category: "Tools & Platforms", items: ["Git", "GitHub", "Vercel", "Render", "WordPress"] },
  { category: "UI/UX & Animation", items: ["Figma", "Framer Motion", "GSAP", "Responsive Design"] },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/2 w-64 h-64 bg-brand-primary/10 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Technical <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-brand-primary mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass p-8 rounded-2xl border border-white/5 hover:border-brand-primary/30 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-6 text-foreground">{skillGroup.category}</h3>
              <div className="flex flex-wrap gap-3">
                {skillGroup.items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 text-sm font-medium rounded-full bg-white/5 border border-white/10 hover:bg-brand-primary hover:border-brand-primary hover:text-white transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
