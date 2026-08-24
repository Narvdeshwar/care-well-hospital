"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PhoneCall, MessageCircle, Menu } from "lucide-react";
import { hospitalConfig } from "@/config/hospital";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={cn(
      "sticky top-0 z-50 w-full transition-all duration-300 border-b",
      isScrolled
        ? "bg-white/95 backdrop-blur-md shadow-sm border-slate-200/60 h-20"
        : "bg-white border-transparent h-24"
    )}>
      <div className="container mx-auto px-4 md:px-6 h-full flex items-center justify-between">


        {/* Logo */}
        <Link href="/" className="flex flex-col items-start group">
          <span className="text-2xl md:text-3xl font-serif font-extrabold text-slate-900 leading-none tracking-tight group-hover:text-red-700 transition-colors">
            CARE <span className="text-red-700">WELL</span>
          </span>
          <span className="text-[9px] md:text-[11px] font-bold text-slate-500 tracking-[0.2em] mt-1">
            SUPER SPECIALITY HOSPITAL
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {["About", "Specialities", "Facilities", "Doctors", "Location"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-semibold text-slate-600 hover:text-red-700 transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-red-700 hover:after:w-full after:transition-all after:duration-300"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <Button variant="outline" asChild className="gap-2 rounded-full hidden lg:flex border-green-200 text-green-700 hover:bg-green-50 hover:text-green-800 hover:border-green-300 shadow-sm transition-all">
            <a href={`https://wa.me/${hospitalConfig.contact.whatsappUrl}`} target="_blank" rel="noreferrer">
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          </Button>
          <Button asChild className="gap-2 rounded-full shadow-[0_4px_15px_rgb(185,28,28,0.2)] hover:shadow-[0_6px_20px_rgb(185,28,28,0.3)] bg-red-700 hover:bg-red-800 transition-all">
            <a href={`tel:${hospitalConfig.contact.phoneUrl}`}>
              <PhoneCall className="h-4 w-4" />
              Call Now
            </a>
          </Button>

          <Button variant="ghost" size="icon" className="md:hidden text-slate-700">
            <Menu className="h-6 w-6" />
          </Button>
        </div>

      </div>
    </header>
  );
}
