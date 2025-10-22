import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      detail: "(206) 919-6886",
      link: "tel:+12069196886",
    },
    {
      icon: Mail,
      title: "Email",
      detail: "marci@pahrumprealty.com",
      link: "mailto:marci@pahrumprealty.com",
    },
    {
      icon: MapPin,
      title: "Office",
      detail: "3190 HW-160, Suite F, Pahrump, Nevada 89048",
      link: "https://maps.google.com/?q=3190+HW-160,+Suite+F,+Pahrump,+Nevada+89048",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-block">
            <span className="text-secondary font-semibold tracking-wider uppercase text-sm">
              Get In Touch
            </span>
            <div className="h-1 w-20 bg-secondary mt-2 mx-auto" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            Start Your Journey Today
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to find your dream home or sell your property? Let's connect and make it happen.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Cards */}
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <Card
                key={index}
                className="shadow-soft hover:shadow-medium transition-shadow hover-lift border-0"
              >
                <CardContent className="p-6">
                  <a
                    href={info.link}
                    className="flex items-start gap-4 group"
                  >
                    <div className="p-3 rounded-lg bg-secondary/10 group-hover:bg-secondary/20 transition-colors">
                      <info.icon className="h-6 w-6 text-secondary" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                        {info.title}
                      </p>
                      <p className="text-lg font-semibold text-primary group-hover:text-secondary transition-colors">
                        {info.detail}
                      </p>
                    </div>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 shadow-medium border-0">
            <CardContent className="p-8">
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      First Name
                    </label>
                    <Input
                      placeholder="John"
                      className="border-border focus:border-secondary focus:ring-secondary"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground">
                      Last Name
                    </label>
                    <Input
                      placeholder="Doe"
                      className="border-border focus:border-secondary focus:ring-secondary"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Email
                  </label>
                  <Input
                    type="email"
                    placeholder="john.doe@example.com"
                    className="border-border focus:border-secondary focus:ring-secondary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Phone
                  </label>
                  <Input
                    type="tel"
                    placeholder="(555) 123-4567"
                    className="border-border focus:border-secondary focus:ring-secondary"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">
                    Message
                  </label>
                  <Textarea
                    placeholder="Tell me about your real estate needs..."
                    rows={6}
                    className="border-border focus:border-secondary focus:ring-secondary resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-secondary hover:text-primary text-primary-foreground font-semibold py-6 rounded-full transition-all"
                >
                  Send Message
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;
