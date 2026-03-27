import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import DepartmentsSection from "@/components/DepartmentsSection";
import AdmissionsSection from "@/components/AdmissionsSection";
import CampusLifeSection from "@/components/CampusLifeSection";
import CampusTour3D from "@/components/CampusTour3D";
import EventsSection from "@/components/EventsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Chatbot from "@/components/Chatbot";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <DepartmentsSection />
      <CampusTour3D />
      <AdmissionsSection />
      <CampusLifeSection />
      <EventsSection />
      <ContactSection />
      <Footer />
      <Chatbot />
    </div>
  );
};

export default Index;
