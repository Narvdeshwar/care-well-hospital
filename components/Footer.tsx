import { hospitalConfig } from "@/config/hospital";
import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-slate-900 text-slate-300 py-16 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          <div>
            <div className="flex flex-col mb-6">
              <span className="text-xl md:text-2xl font-bold text-red-500 leading-none tracking-tight">
                CARE WELL
              </span>
              <span className="text-[10px] md:text-xs font-medium text-slate-400 tracking-wider">
                SUPER SPECIALITY HOSPITAL
              </span>
            </div>
            <p className="text-sm text-slate-400 mb-6">
              {hospitalConfig.description}
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#about" className="hover:text-red-400 transition-colors">About Us</Link></li>
              <li><Link href="#specialities" className="hover:text-red-400 transition-colors">Specialities</Link></li>
              <li><Link href="#facilities" className="hover:text-red-400 transition-colors">Facilities</Link></li>
              <li><Link href="#doctors" className="hover:text-red-400 transition-colors">Doctors</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="#emergency" className="hover:text-red-400 transition-colors">24/7 Emergency</Link></li>
              <li><Link href="#diagnostics" className="hover:text-red-400 transition-colors">Diagnostics</Link></li>
              <li><Link href="#consultation" className="hover:text-red-400 transition-colors">Consultation</Link></li>
              <li><Link href="#surgery" className="hover:text-red-400 transition-colors">Surgery</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li><span className="text-slate-500 block text-xs">Phone</span> <a href={`tel:${hospitalConfig.contact.phoneUrl}`} className="hover:text-white transition-colors">{hospitalConfig.contact.phone}</a></li>
              <li><span className="text-slate-500 block text-xs">WhatsApp</span> <a href={`https://wa.me/${hospitalConfig.contact.whatsappUrl}`} className="hover:text-white transition-colors">{hospitalConfig.contact.whatsapp}</a></li>
              <li><span className="text-slate-500 block text-xs">Email</span> <a href={`mailto:${hospitalConfig.contact.email}`} className="hover:text-white transition-colors">{hospitalConfig.contact.email}</a></li>
              <li className="pt-2"><span className="text-slate-500 block text-xs">Address</span> {hospitalConfig.contact.address}</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {currentYear} {hospitalConfig.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
