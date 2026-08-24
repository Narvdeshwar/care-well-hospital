"use client";

import { specialities } from "@/data/specialities";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Specialities() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <section id="specialities" className="py-28 bg-white relative">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.02] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <motion.div 
            className="max-w-2xl"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[1px] w-8 bg-amber-500" />
              <span className="text-amber-600 font-bold tracking-[0.2em] text-xs uppercase">Departments</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">Centres of <span className="text-red-700 italic">Excellence</span></h2>
            <p className="text-lg text-slate-600 font-light leading-relaxed">Expert medical care across multiple disciplines, delivered by renowned specialists in a state-of-the-art environment.</p>
          </motion.div>
        </div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {specialities.map((spec) => {
            const IconComponent = Icons[spec.icon as keyof typeof Icons] as React.ElementType;
            
            return (
              <motion.a 
                variants={itemVariants}
                key={spec.id}
                href="#appointment"
                className="group p-8 bg-slate-50/50 rounded-2xl transition-all duration-500 border border-slate-100 hover:border-red-200 hover:bg-white hover:shadow-[0_20px_40px_rgb(185,28,28,0.06)] relative overflow-hidden flex flex-col h-full"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-red-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                
                <div className="h-16 w-16 rounded-full bg-white border border-slate-100 text-slate-700 flex items-center justify-center mb-8 relative z-10 group-hover:border-red-200 group-hover:text-red-700 group-hover:scale-110 shadow-sm transition-all duration-500">
                  {IconComponent && <IconComponent className="h-7 w-7" strokeWidth={1.5} />}
                </div>
                
                <h3 className="text-xl font-serif font-bold text-slate-900 mb-3 relative z-10 group-hover:text-red-800 transition-colors">{spec.name}</h3>
                <p className="text-sm text-slate-500 mb-8 flex-grow relative z-10 font-light leading-relaxed">{spec.description}</p>
                
                <div className="flex items-center text-amber-600 font-semibold text-xs tracking-widest uppercase group-hover:text-red-700 transition-colors duration-300 relative z-10">
                  Explore <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
