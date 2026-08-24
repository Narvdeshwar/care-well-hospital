"use client";

import { motion } from "framer-motion";
import { ShieldCheck, HeartPulse } from "lucide-react";

export default function AyushmanYojana() {
  return (
    <section className="py-20 bg-slate-50 border-y border-slate-200 overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-orange-500 via-white to-green-600 z-20" />
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-orange-100/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-green-100/50 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          className="w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          
          {/* Left Side: PM Modi */}
          <div className="w-full lg:w-1/4 flex justify-center lg:justify-start order-2 lg:order-1">
            <div className="flex flex-col items-center group">
              <div className="w-40 md:w-48 lg:w-full max-w-[220px] aspect-[3/4] relative overflow-hidden rounded-t-[5rem] rounded-b-xl border-[6px] border-white shadow-[0_15px_40px_rgb(0,0,0,0.12)] bg-orange-50 transition-transform duration-500 group-hover:-translate-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="/pm-modi.jpg" 
                  alt="Hon'ble PM Shri Narendra Modi"
                  className="w-full h-full object-cover object-top"
                />
                {/* Gradient overlay at bottom for text readability if needed */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="bg-white px-5 py-3 rounded-2xl shadow-lg border border-slate-100 w-11/12 text-center relative z-20 -mt-6">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Hon&apos;ble PM</p>
                <p className="text-sm font-bold text-slate-900 leading-tight">Shri Narendra Modi</p>
              </div>
            </div>
          </div>

          {/* Center Content */}
          <div className="w-full lg:w-2/4 flex flex-col items-center text-center px-4 order-1 lg:order-2 mb-10 lg:mb-0">
            <div className="inline-flex items-center gap-2 px-5 py-2 bg-white text-orange-700 rounded-full text-xs sm:text-sm font-bold mb-8 border border-orange-200 shadow-sm">
              <ShieldCheck className="h-4 w-4" />
              Government Approved Hospital
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-slate-900 mb-6 leading-[1.1]">
              Free Treatment Under <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-green-600">Ayushman Bharat</span>
            </h2>
            
            <p className="text-lg text-slate-600 mb-10 max-w-lg mx-auto font-light leading-relaxed">
              We are proud to be fully empaneled under the PMJAY scheme. Eligible cardholders receive <strong className="text-slate-800 font-semibold">100% cashless, free-of-cost treatment</strong> for major surgeries.
            </p>

            <div className="flex items-center gap-5 bg-white px-8 py-5 rounded-3xl shadow-[0_10px_30px_rgb(0,0,0,0.08)] border border-slate-100 transform hover:scale-105 transition-transform duration-300">
              <div className="h-14 w-14 rounded-full bg-green-50 flex items-center justify-center text-green-600 shrink-0 border border-green-100">
                <HeartPulse className="h-7 w-7" />
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-0.5">Health Cover</p>
                <p className="text-2xl font-bold text-slate-900">₹5 Lakhs/Year</p>
              </div>
            </div>
          </div>

          {/* Right Side: CM Yogi */}
          <div className="w-full lg:w-1/4 flex justify-center lg:justify-end order-3 lg:order-3">
            <div className="flex flex-col items-center group">
              <div className="w-40 md:w-48 lg:w-full max-w-[220px] aspect-[3/4] relative overflow-hidden rounded-t-[5rem] rounded-b-xl border-[6px] border-white shadow-[0_15px_40px_rgb(0,0,0,0.12)] bg-orange-50 transition-transform duration-500 group-hover:-translate-y-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src="/cm-yogi.jpg" 
                  alt="Hon'ble CM Shri Yogi Adityanath"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="bg-white px-5 py-3 rounded-2xl shadow-lg border border-slate-100 w-11/12 text-center relative z-20 -mt-6">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-0.5">Hon&apos;ble CM</p>
                <p className="text-sm font-bold text-slate-900 leading-tight">Shri Yogi Adityanath</p>
              </div>
            </div>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
}
