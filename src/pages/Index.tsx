import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MenuSection from "@/components/MenuSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import ReviewsSection from "@/components/ReviewsSection";
import CateringSection from "@/components/CateringSection";
import SubscriptionSection from "@/components/SubscriptionSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <div id="about"><AboutSection /></div>
      <div id="menu"><MenuSection /></div>
      <WhyChooseUs />
      <div id="reviews"><ReviewsSection /></div>
      <div id="catering"><CateringSection /></div>
      <div id="subscription"><SubscriptionSection /></div>
      <div id="location"><LocationSection /></div>
      <Footer />
      {/* Spacer for mobile sticky CTA */}
      <div className="h-16 md:hidden" />
    </div>
  );
};

export default Index;
