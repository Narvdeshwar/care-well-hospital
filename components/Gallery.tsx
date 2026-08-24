"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

// Actual gallery images from the public/gallery folder
export const galleryImages = [
  { src: "/gallery/icu.webp", alt: "State-of-the-art Intensive Care Unit", category: "ICU" },
  { src: "/gallery/operation.webp", alt: "Advanced Modular Operation Theater", category: "Operation Theater" },
  { src: "/gallery/nicu.webp", alt: "Neonatal Intensive Care Unit (NICU)", category: "NICU" },
  { src: "/gallery/pathology.webp", alt: "24/7 Advanced Pathology Lab", category: "Pathology" },
  { src: "/gallery/general-ward.webp", alt: "Clean & Spacious General Ward", category: "Wards" },
  { src: "/gallery/ambulance.webp", alt: "24/7 Emergency Ambulance Service", category: "Emergency" },
];

export default function Gallery() {
  const displayedImages = galleryImages.slice(0, 6);

  return (
    <section id="gallery" className="py-24 bg-white border-t border-slate-100">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          className="text-center max-w-3xl mx-auto mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-[2px] w-8 bg-amber-500" />
            <span className="text-amber-600 font-bold tracking-[0.2em] text-[10px] uppercase">Inside Our Hospital</span>
            <div className="h-[2px] w-8 bg-amber-500" />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-6 leading-tight">
            Hospital <span className="text-red-700 italic">Gallery</span>
          </h2>
          <p className="text-lg text-slate-600 font-light leading-relaxed">
            Take a virtual tour of our state-of-the-art facilities, modern equipment, and patient-friendly environment designed for your comfort.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedImages.map((image, index) => (
            <motion.div
              key={`${image.src}-${index}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 6) * 0.05 }}
              className="group relative aspect-[4/3] rounded-3xl overflow-hidden shadow-sm bg-slate-100 border border-slate-200/60"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110 z-10"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20" />
              
              <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-30">
                <p className="text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">{image.category}</p>
                <p className="text-white font-serif text-xl font-bold">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-14 flex justify-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Button 
            asChild
            variant="outline"
            size="lg"
            className="rounded-full px-8 h-12 border-slate-200 text-slate-600 hover:text-red-700 hover:border-red-200 hover:bg-red-50 transition-all shadow-sm group"
          >
            <Link href="/gallery">
              View Full Gallery
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
