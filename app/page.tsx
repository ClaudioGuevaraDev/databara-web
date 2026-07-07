import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import EnginesStrip from "@/components/EnginesStrip";
import Features from "@/components/Features";
import Download from "@/components/Download";
import Community from "@/components/Community";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <EnginesStrip />
        <Features />
        <Download />
        <Community />
      </main>
      <Footer />
    </>
  );
}
