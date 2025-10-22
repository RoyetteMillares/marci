import { Card, CardContent } from "@/components/ui/card";
import { Home, Search, FileText, TrendingUp, Shield, Users } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Search,
      title: "Property Search",
      description: "Access exclusive listings and find your perfect home with personalized search assistance.",
    },
    {
      icon: Home,
      title: "Home Buying",
      description: "Expert guidance through every step of the buying process, from offer to closing.",
    },
    {
      icon: TrendingUp,
      title: "Home Selling",
      description: "Maximize your property's value with strategic marketing and expert negotiation.",
    },
    {
      icon: FileText,
      title: "Market Analysis",
      description: "Comprehensive market insights and property valuations for informed decisions.",
    },
    {
      icon: Shield,
      title: "Investment Properties",
      description: "Identify lucrative investment opportunities in the Pahrump real estate market.",
    },
    {
      icon: Users,
      title: "Relocation Services",
      description: "Seamless relocation support for those moving to the Pahrump area.",
    },
  ];

  return (
    <section className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-block">
            <span className="text-secondary font-semibold tracking-wider uppercase text-sm">
              What I Offer
            </span>
            <div className="h-1 w-20 bg-secondary mt-2 mx-auto" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold">
            Comprehensive Real Estate Services
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Full-service real estate solutions tailored to your unique needs and goals
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="glass-dark border-white/10 hover:border-secondary/50 transition-all duration-300 hover-lift group"
            >
              <CardContent className="p-8 space-y-4">
                <div className="inline-flex p-3 rounded-xl bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                  <service.icon className="h-8 w-8 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  {service.title}
                </h3>
                <p className="text-white/70 leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
