"use client";

import { facilities } from "@/data/facilities";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function Facilities() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <section id="facilities" className="py-24 bg-white overflow-hidden relative">
      {/* Background decoration */}
      <div className="absolute right-0 top-0 w-1/2 h-full bg-slate-50/50 skew-x-12 translate-x-32 pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div
          className="mb-20 text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-red-600 font-semibold tracking-wider text-sm uppercase mb-3 block">Infrastructure</span>
          <h2 className="text-3xl md:text-5xl font-bold text-red-950 mb-6 tracking-tight">Everything You Need Under One Roof</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            From critical care to advanced diagnostics, our infrastructure is designed to provide comprehensive medical services without the need to go elsewhere.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {facilities.map((facility) => (
              <motion.div key={facility.id} variants={itemVariants} className="flex gap-4 group">
                <div className="mt-1 bg-red-50 rounded-full p-1 h-fit group-hover:bg-red-100 transition-colors">
                  <CheckCircle2 className="h-6 w-6 text-red-600 shrink-0" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 mb-2 text-lg group-hover:text-red-900 transition-colors">{facility.name}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{facility.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            className="relative h-[600px] w-full rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgb(0,0,0,0.15)] group"
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, type: "spring" }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-red-950/80 via-red-950/20 to-transparent z-10 mix-blend-multiply" />
            <div className="w-full h-full bg-slate-200 flex items-center justify-center text-slate-500 relative">
              {/* Actual hospital image */}
              <div className="absolute inset-0 bg-[url('/hospital.webp')] bg-cover bg-center transition-transform duration-700 group-hover:scale-105" />
            </div>

            <div className="absolute bottom-8 left-8 right-8 z-20">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl shadow-2xl flex items-center justify-between transform transition-transform duration-500 group-hover:-translate-y-2">
                <div>
                  <p className="text-sm font-medium text-red-300 mb-1 tracking-wide">State-of-the-art</p>
                  <p className="text-2xl font-bold text-white">Intensive Care Unit</p>
                </div>
                <div className="h-14 w-14 rounded-2xl bg-red-500/90 backdrop-blur-sm flex items-center justify-center text-white font-bold text-lg shadow-inner">
                  24/7
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
