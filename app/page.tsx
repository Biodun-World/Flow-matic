import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/hero";
import SocialProof from "@/components/sections/SocialProof";
import Features from "@/components/sections/Features";
import HowItWorks from "@/components/sections/HowitWorks";
import Pricing from "@/components/sections/Pricing";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <SocialProof />
      <Features />
      <HowItWorks />
      <Pricing />
       <CTA />
      <Footer />
    </main>
  );
}