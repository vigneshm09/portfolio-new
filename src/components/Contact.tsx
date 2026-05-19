"use client";

import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Let's <span className="text-gradient">Connect</span>
          </h2>
          <div className="w-20 h-1 bg-brand-primary mx-auto rounded-full" />
          <p className="mt-6 text-foreground/70 max-w-lg mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto glass p-8 md:p-12 rounded-3xl grid grid-cols-1 md:grid-cols-2 gap-12 border border-white/5">
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
            
            <a href="mailto:vignesh09102004@gmail.com" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                <Mail className="w-5 h-5 group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-foreground/50 font-medium uppercase tracking-wider mb-1">Email</p>
                <p className="text-foreground/90 font-medium">vignesh09102004@gmail.com</p>
              </div>
            </a>

            <a href="https://www.linkedin.com/in/vigneshm09" target="_blank" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-brand-secondary transition-colors">
                <FaLinkedin className="w-5 h-5 group-hover:text-white" />
              </div>
              <div>
                <p className="text-sm text-foreground/50 font-medium uppercase tracking-wider mb-1">LinkedIn</p>
                <p className="text-foreground/90 font-medium">linkedin.com/in/vigneshm09</p>
              </div>
            </a>

            <a href="https://github.com/vigneshm09" target="_blank" className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                <FaGithub className="w-5 h-5 group-hover:text-black" />
              </div>
              <div>
                <p className="text-sm text-foreground/50 font-medium uppercase tracking-wider mb-1">GitHub</p>
                <p className="text-foreground/90 font-medium">github.com/vigneshm09</p>
              </div>
            </a>
          </div>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-foreground/70 mb-2">Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground/70 mb-2">Email</label>
              <input 
                type="email" 
                placeholder="john@example.com"
                className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground/70 mb-2">Message</label>
              <textarea 
                rows={4}
                placeholder="Hello Vignesh..."
                className="w-full px-5 py-4 rounded-xl bg-black/40 border border-white/10 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all resize-none"
              ></textarea>
            </div>
            <button className="w-full py-4 rounded-md bg-brand-primary text-white font-semibold hover:bg-brand-primary/90 transition-all shadow-md">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
