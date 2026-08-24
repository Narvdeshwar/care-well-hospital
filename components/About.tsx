"use client";

import { Users, Activity, HeartHandshake } from "lucide-react";
import { hospitalConfig } from "@/config/hospital";
import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } }
  };

  return (
    <section id="about" className="py-24 relative bg-white overflow-hidden">
      {/* Decorative background blur */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-red-50/80 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-red-600 font-semibold tracking-wider text-sm uppercase mb-3 block">Why Choose Us</span>
          <h2 className="text-3xl md:text-5xl font-bold text-red-950 mb-6 tracking-tight">Healthcare Designed Around You</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            {hospitalConfig.shortName} is committed to providing world-class medical care with a focus on patient comfort, safety, and holistic healing.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          <motion.div variants={itemVariants} className="group relative p-8 rounded-3xl bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:scale-110 transition-transform duration-500" />
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-red-100 to-red-50 flex items-center justify-center text-red-700 mb-6 relative z-10 shadow-inner">
              <Users className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 relative z-10 group-hover:text-red-700 transition-colors">Experienced Care</h3>
            <p className="text-slate-600 leading-relaxed relative z-10">
              Specialist doctors and trained healthcare professionals with decades of combined experience.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="group relative p-8 rounded-3xl bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:scale-110 transition-transform duration-500" />
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-red-100 to-red-50 flex items-center justify-center text-red-700 mb-6 relative z-10 shadow-inner">
              <Activity className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 relative z-10 group-hover:text-red-700 transition-colors">Advanced Facilities</h3>
            <p className="text-slate-600 leading-relaxed relative z-10">
              Modern infrastructure and cutting-edge diagnostic capabilities for accurate treatment.
            </p>
          </motion.div>

          <motion.div variants={itemVariants} className="group relative p-8 rounded-3xl bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(0,0,0,0.08)] transition-all duration-500 hover:-translate-y-2 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -mr-4 -mt-4 opacity-50 group-hover:scale-110 transition-transform duration-500" />
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-indigo-100 to-indigo-50 flex items-center justify-center text-indigo-700 mb-6 relative z-10 shadow-inner">
              <HeartHandshake className="h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3 relative z-10 group-hover:text-indigo-700 transition-colors">Patient First</h3>
            <p className="text-slate-600 leading-relaxed relative z-10">
              Focused on safety, comfort, and personalised care to ensure a smooth recovery journey.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
