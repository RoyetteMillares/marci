import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bed, Bath, Square, MapPin } from "lucide-react";
import property1 from "@/assets/property-1.jpg";
import property2 from "@/assets/property-2.jpg";
import property3 from "@/assets/property-3.jpg";

const FeaturedProperties = () => {
  const properties = [
    {
      id: 1,
      image: property1,
      title: "Modern Desert Oasis",
      price: "$625,000",
      location: "Pahrump Valley",
      beds: 4,
      baths: 3,
      sqft: "3,200",
      status: "New Listing",
    },
    {
      id: 2,
      image: property2,
      title: "Luxury Mountain View Estate",
      price: "$850,000",
      location: "Mountain View",
      beds: 5,
      baths: 4,
      sqft: "4,500",
      status: "Featured",
    },
    {
      id: 3,
      image: property3,
      title: "Contemporary Ranch Style",
      price: "$475,000",
      location: "West Pahrump",
      beds: 3,
      baths: 2,
      sqft: "2,800",
      status: "Just Listed",
    },
  ];

  return (
    <section className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <div className="inline-block">
            <span className="text-secondary font-semibold tracking-wider uppercase text-sm">
              Exclusive Listings
            </span>
            <div className="h-1 w-20 bg-secondary mt-2 mx-auto" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            Featured Properties
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover handpicked luxury homes in Pahrump's most desirable locations
          </p>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <Card
              key={property.id}
              className="group overflow-hidden border-0 shadow-medium hover:shadow-large transition-all duration-500 hover-lift bg-card"
            >
              {/* Image Container */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Status Badge */}
                <Badge className="absolute top-4 left-4 bg-secondary text-primary font-semibold shadow-soft">
                  {property.status}
                </Badge>

                {/* Price on Hover */}
                <div className="absolute bottom-4 left-4 right-4 transform translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <p className="text-3xl font-bold text-white">
                    {property.price}
                  </p>
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                {/* Title and Location */}
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-primary group-hover:text-secondary transition-colors">
                    {property.title}
                  </h3>
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm">{property.location}</span>
                  </div>
                </div>

                {/* Property Details */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Bed className="h-4 w-4" />
                    <span>{property.beds}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Bath className="h-4 w-4" />
                    <span>{property.baths}</span>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Square className="h-4 w-4" />
                    <span>{property.sqft} sqft</span>
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  className="w-full bg-primary hover:bg-secondary hover:text-primary text-primary-foreground transition-colors"
                  variant="default"
                >
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button
            size="lg"
            variant="outline"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 rounded-full font-semibold"
          >
            View All Properties
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;
