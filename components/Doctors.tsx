"use client";

import { doctors } from "@/data/doctors";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export default function Doctors() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } }
  };

  return (
    <section id="doctors" className="py-24 bg-slate-50 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-2xl text-center md:text-left">
            <span className="text-amber-600 font-bold tracking-[0.2em] text-xs uppercase mb-3 block">Our Medical Team</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4 leading-tight">Meet Our <span className="text-red-700 italic">Specialists</span></h2>
            <p className="text-lg text-slate-600 font-light">Highly qualified experts dedicated to providing the best possible care with compassion.</p>
          </div>
          <Button variant="outline" className="hidden md:flex rounded-full px-8 bg-white border-red-200 text-red-900 hover:bg-red-50">
            View All Specialists
          </Button>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {doctors.map((doctor) => (
            <motion.div key={doctor.id} variants={itemVariants} className="group bg-white rounded-3xl p-8 shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 flex flex-col items-center text-center hover:shadow-[0_15px_30px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-2">
              <div className="w-32 h-32 rounded-full mb-6 overflow-hidden border-4 border-red-50 group-hover:border-red-100 transition-colors relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-red-100 to-red-50 flex items-center justify-center text-blue-300">
                  <span className="text-xs font-medium">Photo</span>
                </div>
              </div>
              
              <div className="flex text-yellow-400 mb-3">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="h-3 w-3 fill-current" />)}
              </div>
              
              <h3 className="text-xl font-serif font-bold text-slate-900 mb-1 group-hover:text-red-700 transition-colors">{doctor.name}</h3>
              <p className="text-red-600 font-bold text-sm mb-3 tracking-wide">{doctor.specialty}</p>
              
              <div className="text-sm text-slate-500 mb-6 space-y-1.5 w-full bg-slate-50 rounded-xl p-3">
                <p className="font-medium text-slate-700">{doctor.qualifications}</p>
                <p>Exp: <span className="font-semibold">{doctor.experience}</span></p>
              </div>
              
              <Button className="w-full mt-auto rounded-xl shadow-md hover:shadow-lg bg-red-900 hover:bg-red-800 transition-all group-hover:bg-red-600" size="lg" asChild>
                <a href="#appointment">Book Appointment</a>
              </Button>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="mt-12 text-center md:hidden">
          <Button variant="outline" className="rounded-full px-8 bg-white">
            View All Specialists
          </Button>
        </div>
      </div>
    </section>
  );
}
