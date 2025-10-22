import { Award, Heart, Key, TrendingUp } from "lucide-react";
import marciImage from "@/assets/marci.png";


const About = () => {
  const stats = [
    { icon: Key, value: "90+", label: "Clients Helped (2021)" },
    { icon: Heart, value: "28.5M", label: "Sales Volume (2021)" },
    { icon: Award, value: "3 Decades", label: "Real Estate Experience" },
    { icon: TrendingUp, value: "Top Sales", label: "Last 5 Years" },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Profile */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-block">
                <span className="text-secondary font-semibold tracking-wider uppercase text-sm">
                  Your Trusted Partner
                </span>
                <div className="h-1 w-20 bg-secondary mt-2" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-primary">
                Meet Marci Metzger
              </h2>
            </div>

            <div className="space-y-6 text-foreground/80 leading-relaxed">
              <p className="text-lg">
                <strong>REALTOR FOR NEARLY 3 DECADES!</strong> With extensive experience 
                in the Pahrump real estate market, I bring unparalleled knowledge and 
                dedication to every transaction.
              </p>
              <p className="text-lg">
                We helped nearly 90 clients in 2021, and closed 28.5 million in sales! 
                Our team works hard everyday to grow and learn, so that we may continue 
                to excel in our market. Our clients deserve our best, & we want to make 
                sure our best is better every year.
              </p>
              <p className="text-lg">
                <strong>Don't Just List it... Get it SOLD!</strong> We exhaust every avenue 
                to ensure our listings are at the fingertips of every possible buyer, 
                getting you top dollar for your home.
              </p>
              <p className="text-lg font-medium text-primary">
                Nobody knows the market like we do. Enjoy having a pro at your service.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-8">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="space-y-2 hover-lift cursor-default"
                >
                  <stat.icon className="h-8 w-8 text-secondary" />
                  <div className="text-3xl font-bold text-primary">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Profile Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-large hover-lift">
              <div className="aspect-[3/4] bg-gradient-to-br from-primary/10 to-secondary/10">
                <img 
                  src={marciImage} 
                  alt="Marci Metzger - Real Estate Agent"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-secondary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-primary/20 rounded-full blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;