import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CoveredSection from "@/components/CoveredSection";
import SpecsSection from "@/components/SpecsSection";
import ProductGrid from "@/components/ProductGrid";
import EngineeredSection from "@/components/EngineeredSection";
import InstagramSection from "@/components/InstagramSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main>
        <Hero />
        <CoveredSection />
        <SpecsSection />
        <ProductGrid />
        <EngineeredSection />
        <InstagramSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
