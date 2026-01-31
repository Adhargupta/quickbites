import Navbar from "../components/Navbar";
import HeroSection2 from "../components/HeroSection";
import HowItWorksSection from "../components/HowItWorksSection";
import PopularDishesSection from "../components/PopularDishesSection";
import WhyQuickBiteSection from "../components/WhyQuickBiteSection";
import FinalCTASection from "../components/FinalCTASection";
import Footer from "../components/Footer";

const Index = () => {
  return (
    <div className="w-[100%] min-h-screen bg-background">
      <Navbar />
      <main>
        <HeroSection2 />
        <HowItWorksSection />
        <PopularDishesSection />
        <WhyQuickBiteSection />
        <FinalCTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
