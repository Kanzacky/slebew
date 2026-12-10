import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TentangDesaSection from "@/components/TentangDesaSection";
import StatistikSection from "@/components/StatistikSection";
import PertanianPotensiSection from "@/components/PertanianPotensiSection";
import PasarDesaSection from "@/components/PasarDesaSection";
import DirektoriUmkmSection from "@/components/DirektoriUmkmSection";
import PemerintahanSection from "@/components/PemerintahanSection";
import SosialGaleriSection from "@/components/SosialGaleriSection";
import LokasiDanAjakanSection from "@/components/LokasiDanAjakanSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#f8f7f2] text-[#19221c]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <TentangDesaSection />
        <StatistikSection />
        <PertanianPotensiSection />
        <PasarDesaSection />
        <DirektoriUmkmSection />
        <PemerintahanSection />
        <SosialGaleriSection />
        <LokasiDanAjakanSection />
      </main>
      <Footer />
    </div>
  );
}
