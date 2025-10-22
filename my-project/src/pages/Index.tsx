import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedProperties from "@/components/FeaturedProperties";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <FeaturedProperties />
      <Services />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;