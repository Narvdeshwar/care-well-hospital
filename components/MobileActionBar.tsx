"use client";

import { PhoneCall, MessageCircle, CalendarPlus } from "lucide-react";
import { hospitalConfig } from "@/config/hospital";
import BookModalWrapper from "./BookModalWrapper";

export default function MobileActionBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden bg-white border-t shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
      <a
        href={`tel:${hospitalConfig.contact.phoneUrl}`}
        className="flex-1 flex flex-col items-center justify-center py-3 text-red-900 active:bg-slate-50 transition-colors"
      >
        <PhoneCall className="h-5 w-5 mb-1" />
        <span className="text-[10px] font-semibold tracking-wide">CALL NOW</span>
      </a>
      
      <div className="w-[1px] bg-slate-200 my-2" />
      
      <a
        href={`https://wa.me/${hospitalConfig.contact.whatsappUrl}?text=Hello, I would like to enquire about an appointment at Care Well Super Speciality Hospital.`}
        target="_blank"
        rel="noreferrer"
        className="flex-1 flex flex-col items-center justify-center py-3 text-green-600 active:bg-green-50 transition-colors"
      >
        <MessageCircle className="h-5 w-5 mb-1" />
        <span className="text-[10px] font-semibold tracking-wide">WHATSAPP</span>
      </a>

      <div className="w-[1px] bg-slate-200 my-2" />
      
      <BookModalWrapper className="flex-1 flex flex-col items-center justify-center cursor-pointer">
        <div className="flex-1 w-full flex flex-col items-center justify-center py-3 bg-red-600 text-white active:bg-red-700 transition-colors">
          <CalendarPlus className="h-5 w-5 mb-1" />
          <span className="text-[10px] font-semibold tracking-wide">BOOK</span>
        </div>
      </BookModalWrapper>
    </div>
  );
}
