"use client";

import { Button } from "@/components/ui/button";
import { hospitalConfig } from "@/config/hospital";
import { ArrowRight, Clock, Users } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import BookModalWrapper from "./BookModalWrapper";

export default function Hero() {
  return (
    <section className="relative bg-slate-50 pt-10 pb-16 md:pt-4 md:pb-24 overflow-hidden">
      {/* Premium Decorative background elements */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[70%] rounded-full bg-gradient-to-b from-red-100/60 to-transparent blur-3xl opacity-70" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[50%] rounded-full bg-gradient-to-t from-orange-50/80 to-transparent blur-3xl opacity-70" />

        {/* Subtle grid pattern for texture */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-30 mix-blend-multiply" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* Left Content */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="h-[2px] w-8 bg-amber-500" />
                <span className="text-amber-600 font-bold tracking-[0.2em] text-[10px] uppercase">Excellence in Healthcare</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-slate-900 leading-[1.1] mb-4">
                Advanced Healing.<br />
                <span className="text-red-700 italic">Compassionate Care.</span>
              </h1>

              <p className="text-base md:text-lg text-slate-600 mb-8 leading-relaxed font-light">
                {hospitalConfig.description} Experience international standards of medical excellence right here in your city.
              </p>
            </motion.div>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <BookModalWrapper>
                <Button size="lg" className="rounded-full shadow-[0_8px_30px_rgb(185,28,28,0.25)] hover:shadow-[0_12px_40px_rgb(185,28,28,0.35)] text-base px-8 h-14 bg-red-700 hover:bg-red-800 transition-all duration-300">
                  Book Consultation <ArrowRight className="ml-3 h-5 w-5" />
                </Button>
              </BookModalWrapper>
              <Button size="lg" variant="outline" className="rounded-full bg-white/80 backdrop-blur-sm text-base px-8 h-14 border-slate-200 hover:border-amber-500 hover:bg-white transition-all duration-300 shadow-sm" asChild>
                <a href={`https://wa.me/${hospitalConfig.contact.whatsappUrl}`} target="_blank" rel="noreferrer">
                  Talk to Us on WhatsApp
                </a>
              </Button>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-y-6 gap-x-4 border-t border-slate-200/60 pt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-white shadow-[0_4px_15px_rgb(0,0,0,0.05)] flex items-center justify-center text-amber-600 border border-slate-100">
                  <Clock className="h-5 w-5" />
                </div>
                <span className="text-sm font-semibold text-slate-800 uppercase tracking-wider">24/7<br/>Emergency</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-white shadow-[0_4px_15px_rgb(0,0,0,0.05)] flex items-center justify-center text-amber-600 border border-slate-100">
                  <Users className="h-5 w-5" />
                </div>
                <span className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Expert<br/>Specialists</span>
              </div>
            </motion.div>
          </div>

          {/* Right Content - Visual */}
          <motion.div
            className="relative flex items-center justify-center lg:justify-end mt-10 lg:mt-0"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Main Image with Premium Framing */}
            <div className="relative w-full max-w-md lg:max-w-lg aspect-square sm:aspect-[4/5] max-h-[65vh] rounded-t-[10rem] rounded-b-3xl overflow-hidden shadow-[0_20px_50px_rgb(0,0,0,0.12)] border-4 md:border-[6px] border-white z-10">
              <div className="absolute inset-0 bg-gradient-to-tr from-red-900/10 via-transparent to-transparent mix-blend-overlay z-10 pointer-events-none" />
              <Image 
                src="/hero-section.webp" 
                alt="Care Well Super Speciality Hospital" 
                fill
                className="object-cover object-center"
              />
            </div>

            {/* Decorative Gold Ring */}
            <div className="absolute top-4 right-4 md:top-10 md:right-10 w-24 h-24 md:w-32 md:h-32 rounded-full border border-amber-300/40 z-0" />
            <div className="absolute bottom-10 left-[-5%] md:bottom-20 md:left-0 w-32 h-32 md:w-48 md:h-48 rounded-full border border-red-200/40 z-0" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
