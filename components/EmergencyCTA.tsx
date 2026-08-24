"use client";

import { Button } from "@/components/ui/button";
import { hospitalConfig } from "@/config/hospital";
import { PhoneCall, MessageCircle } from "lucide-react";

export default function EmergencyCTA() {
  return (
    <section className="bg-red-950 py-8 relative z-20 shadow-xl hidden md:block">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-bold mb-1">Need Medical Assistance?</h3>
            <p className="text-red-200">Our emergency team is available 24/7 to help you.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-950 rounded-full" asChild>
              <a href={`tel:${hospitalConfig.contact.emergency}`}>
                <PhoneCall className="mr-2 h-5 w-5" />
                {hospitalConfig.contact.emergency}
              </a>
            </Button>
            <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white rounded-full border-none" asChild>
              <a href={`https://wa.me/${hospitalConfig.contact.whatsappUrl}`} target="_blank" rel="noreferrer">
                <MessageCircle className="mr-2 h-5 w-5" />
                WhatsApp Us
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
