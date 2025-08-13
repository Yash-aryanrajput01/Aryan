import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SectionsTemplate from "@/components/SectionsTemplate"; // Editable templates for your sections
import TrustedBy from "@/components/TrustedBy";
import Features from "@/components/Features";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <SectionsTemplate />
      <TrustedBy />
      <Features />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
