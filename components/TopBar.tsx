import { Ambulance, MapPin } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-red-600 text-white py-2 px-4 relative z-50">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm font-medium tracking-wide">
        <div className="flex items-center gap-2">
          <Ambulance className="h-4 w-4" />
          <span>FREE Ambulance Service within 20 KM Radius</span>
        </div>
        <div className="hidden sm:block w-1 h-1 rounded-full bg-white/50" />
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          <span>24/7 Emergency Response</span>
        </div>
      </div>
    </div>
  );
}
