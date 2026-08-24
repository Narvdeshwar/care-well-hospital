"use client";

import { MapPin, Phone, Clock } from "lucide-react";
import { hospitalConfig } from "@/config/hospital";
import { motion } from "framer-motion";

export default function Location() {
  return (
    <section id="location" className="py-24 bg-white relative border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[2px] w-8 bg-amber-500" />
            <span className="text-amber-600 font-bold tracking-[0.2em] text-[10px] uppercase">Visit Us</span>
            <div className="h-[2px] w-8 bg-amber-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">Reach Our <span className="text-red-700 italic">Hospital</span></h2>
          <p className="text-lg text-slate-600 font-light leading-relaxed">
            Conveniently located to serve you better. We are open 24/7 for all medical emergencies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details Card */}
          <motion.div 
            className="lg:col-span-1 bg-red-900 text-white rounded-[2rem] p-8 md:p-10 shadow-2xl relative overflow-hidden"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-800 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            
            <h3 className="text-2xl font-serif font-bold mb-8 relative z-10">Contact Information</h3>
            
            <div className="space-y-8 relative z-10">
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-red-800/50 p-3 rounded-xl border border-red-700/50">
                  <MapPin className="h-6 w-6 text-amber-400" />
                </div>
                <div>
                  <p className="font-semibold text-red-100 mb-1">Our Address</p>
                  <p className="text-white font-light leading-relaxed">{hospitalConfig.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 bg-red-800/50 p-3 rounded-xl border border-red-700/50">
                  <Phone className="h-6 w-6 text-amber-400" />
                </div>
                <div>
                  <p className="font-semibold text-red-100 mb-1">Call Us</p>
                  <p className="text-white font-light mb-1">Emergency: <a href={`tel:${hospitalConfig.contact.emergency}`} className="font-bold hover:text-amber-400 transition-colors">{hospitalConfig.contact.emergency}</a></p>
                  <p className="text-white font-light">Enquiry: <a href={`tel:${hospitalConfig.contact.phoneUrl}`} className="font-bold hover:text-amber-400 transition-colors">{hospitalConfig.contact.phone}</a></p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 bg-red-800/50 p-3 rounded-xl border border-red-700/50">
                  <Clock className="h-6 w-6 text-amber-400" />
                </div>
                <div>
                  <p className="font-semibold text-red-100 mb-1">Opening Hours</p>
                  <p className="text-white font-bold">24 Hours / 7 Days</p>
                  <p className="text-red-200 text-sm font-light mt-1">Emergency services available around the clock.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Google Map */}
          <motion.div 
            className="lg:col-span-2 rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgb(0,0,0,0.1)] border-4 border-white h-[400px] lg:h-auto bg-slate-100"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <iframe 
              src="https://www.google.com/maps?q=Care+Well+Super+Speciality+Hospital+Nandaur&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[20%] contrast-[1.1]"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
