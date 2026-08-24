import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EmergencyCTA from "@/components/EmergencyCTA";
import AyushmanYojana from "@/components/AyushmanYojana";
import About from "@/components/About";
import Specialities from "@/components/Specialities";
import Facilities from "@/components/Facilities";
import Gallery from "@/components/Gallery";
import Doctors from "@/components/Doctors";
import Location from "@/components/Location";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import MobileActionBar from "@/components/MobileActionBar";

export default function Home() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <Hero />
        <EmergencyCTA />
        <AyushmanYojana />
        <About />
        <Specialities />
        <Facilities />
        <Gallery />
        <Doctors />
        <Location />
        <FinalCTA />
      </main>
      <Footer />
      <MobileActionBar />
    </>
  );
}
