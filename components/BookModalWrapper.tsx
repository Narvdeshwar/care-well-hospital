"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CalendarPlus, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { hospitalConfig } from "@/config/hospital";

export default function BookModalWrapper({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", department: "", message: "" });

  const handleWhatsApp = () => {
    const text = `Hello Care Well Hospital,\n\nI would like to book an appointment.\n\n*Name:* ${formData.name}\n*Department:* ${formData.department || "General"}\n*Message:* ${formData.message}`;
    const url = `https://wa.me/${hospitalConfig.contact.whatsappUrl}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    setIsOpen(false);
  };

  return (
    <>
      <div 
        onClick={(e) => {
          e.preventDefault();
          setIsOpen(true);
        }} 
        className={className}
      >
        {children}
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden z-10"
            >
              <div className="bg-red-700 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3 text-white">
                  <CalendarPlus className="h-6 w-6" />
                  <h3 className="font-serif text-xl font-bold">Book Consultation</h3>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-slate-600 text-sm mb-2">
                  Fill out this quick form. We will direct you to WhatsApp to confirm your appointment.
                </p>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Patient Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Enter your name" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Department (Optional)</label>
                  <select 
                    value={formData.department}
                    onChange={e => setFormData({...formData, department: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all bg-white"
                  >
                    <option value="">Select Department</option>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Gynecology">Gynecology</option>
                    <option value="General Medicine">General Medicine</option>
                    <option value="Pediatrics (NICU)">Pediatrics (NICU)</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Brief Message</label>
                  <textarea 
                    value={formData.message}
                    onChange={e => setFormData({...formData, message: e.target.value})}
                    placeholder="What are your symptoms or reason for visit?" 
                    rows={3}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-red-500 focus:ring-2 focus:ring-red-200 outline-none transition-all resize-none"
                  />
                </div>

                <Button 
                  onClick={handleWhatsApp}
                  disabled={!formData.name.trim()}
                  className="w-full h-14 text-base font-bold rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-green-200 gap-2 mt-4"
                >
                  <Send className="h-5 w-5" />
                  Continue to WhatsApp
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
