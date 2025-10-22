import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import heroImage from "@/assets/hero-pahrump.jpg";

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Luxury Pahrump Real Estate"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/70 to-primary/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="space-y-8 animate-fade-in">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight">
              MARCI METZGER
            </h1>
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-16 bg-secondary" />
              <p className="text-xl md:text-2xl text-white/90 font-light tracking-widest uppercase">
                THE RIDGE REALTY GROUP
              </p>
              <div className="h-px w-16 bg-secondary" />
            </div>
            <p className="text-lg md:text-xl text-white/80 font-light">
              Pahrump Realtor
            </p>
          </div>

          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light">
            Discover exceptional properties in the heart of Nevada's premier desert community
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-primary font-semibold px-8 py-6 text-lg rounded-full shadow-glow hover:shadow-glow hover:scale-105 transition-all"
            >
              View Properties
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-white text-white hover:bg-white hover:text-primary font-semibold px-8 py-6 text-lg rounded-full backdrop-blur-sm bg-white/10 hover:scale-105 transition-all"
            >
              <Phone className="mr-2 h-5 w-5" />
              Contact Me
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-white/50 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
