import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Home, 
  Building, 
  Users, 
  Hammer, 
  Package, 
  Calendar 
} from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "Guest House Cleaning",
      description: "Professional cleaning for guest houses, ensuring spotless accommodations for your visitors with attention to every detail.",
      features: ["Deep room cleaning", "Bathroom sanitization", "Fresh linens", "Common area maintenance"]
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Event Cleaning",
      description: "Complete event cleaning services - before, during, and after your special occasions to keep everything pristine.",
      features: ["Pre-event setup", "During event maintenance", "Post-event cleanup", "Venue restoration"]
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Private House Cleaning",
      description: "Comprehensive home cleaning services tailored to your family's needs with reliable, trusted professionals.",
      features: ["Weekly/Monthly plans", "Kitchen deep clean", "Bathroom sanitization", "Living area dusting"]
    },
    {
      icon: <Building className="w-8 h-8" />,
      title: "Residential Cleaning",
      description: "Complete residential complex cleaning including apartments, condos, and townhouses with flexible scheduling.",
      features: ["Apartment cleaning", "Common areas", "Balcony cleaning", "Move-in ready service"]
    },
    {
      icon: <Hammer className="w-8 h-8" />,
      title: "Post-Construction Cleaning",
      description: "Specialized cleaning after construction or renovation projects to remove dust, debris, and prepare your space.",
      features: ["Dust removal", "Window cleaning", "Floor refinishing", "Detail cleaning"]
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Move-In/Move-Out Cleaning",
      description: "Thorough cleaning services for moving transitions, ensuring your new or old space is immaculate.",
      features: ["Deep sanitization", "Cabinet cleaning", "Appliance cleaning", "Final inspection"]
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="py-20 bg-subtle scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Cleaning Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From residential homes to commercial spaces, we provide comprehensive cleaning solutions 
            tailored to your specific needs with professional excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-smooth border-0 shadow-brand">
              <CardContent className="p-8">
                <div className="flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-xl mb-6 text-white group-hover:scale-110 transition-smooth">
                  {service.icon}
                </div>
                
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-2 h-2 bg-secondary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button 
                  variant="outline" 
                  onClick={scrollToContact}
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Get Quote
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button 
            size="lg"
            onClick={scrollToContact}
            className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-6 text-lg shadow-glow"
          >
            Request Custom Service Quote
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;