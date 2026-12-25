"use client";

import { motion } from "framer-motion";

export function Stats() {
  return (
    <section className="py-24 bg-[#050505] border-t border-white/5 relative overflow-hidden">
      {/* Dark Glow Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-[#0A0A0A] pointer-events-none" />
      
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center divide-x divide-white/5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <div className="text-4xl md:text-5xl font-serif text-white font-light mb-2">
              01
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-accent font-semibold">Apresentação institucional</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <div className="text-4xl md:text-5xl font-serif text-white font-light mb-2">
              02
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-accent font-semibold">Áreas de atuação</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            <div className="text-4xl md:text-5xl font-serif text-white font-light mb-2">
              03
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-accent font-semibold">Conteúdo informativo</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            <div className="text-4xl md:text-5xl font-serif text-white font-light mb-2">
              04
            </div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-accent font-semibold">Contato demonstrativo</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
