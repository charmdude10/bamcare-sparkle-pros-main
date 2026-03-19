import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Heart, 
  Award, 
  Shield, 
  Users, 
  Clock, 
  CheckCircle 
} from "lucide-react";

const AboutSection = () => {
  const features = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Passionate Care",
      description: "We clean with genuine care and attention to every detail"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Professional Excellence",
      description: "Trained professionals delivering consistent quality"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Reliable Service",
      description: "Dependable team you can trust with your space"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Expert Team",
      description: "Experienced professionals with proven results"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Timely Delivery",
      description: "Always on time, respecting your schedule"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Satisfaction Guaranteed",
      description: "Your happiness is our success metric"
    }
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-20 scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              About Bamcare Cleaning Service
            </h2>
            
            <div className="text-lg text-muted-foreground mb-8 leading-relaxed">
              <p className="mb-4">
                From sparkling homes to spotless spaces, we're here to take the stress of cleaning 
                off your shoulders. We clean with care, passion, and precision!
              </p>
              <p>
                Our professional team is dedicated to transforming your environment into a clean, 
                healthy, and comfortable space you'll love to live and work in.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">500+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-secondary mb-2">5+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">100%</div>
                <div className="text-sm text-muted-foreground">Satisfaction Rate</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                onClick={scrollToContact}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8"
              >
                Get Started Today
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open("tel:+2348126760875")}
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8"
              >
                Call for Consultation
              </Button>
            </div>
          </div>

          {/* Right Content - Features Grid */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <Card key={index} className="border-0 shadow-brand hover:shadow-lg transition-smooth">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg mb-4 text-white">
                      {feature.icon}
                    </div>
                    <h3 className="font-bold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Key Features Section */}
        <div className="mt-20 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">Why Choose Bamcare?</h3>
            <p className="text-lg opacity-90">
              We're committed to excellence in every aspect of our service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">💰</div>
              <h4 className="text-xl font-bold mb-2">Affordable Rates</h4>
              <p className="opacity-90">Quality cleaning services at competitive prices that fit your budget</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">👥</div>
              <h4 className="text-xl font-bold mb-2">Professional Team</h4>
              <p className="opacity-90">Trained, reliable, and trustworthy professionals you can count on</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">✨</div>
              <h4 className="text-xl font-bold mb-2">Spotless Results</h4>
              <p className="opacity-90">Neat, clean, and satisfying results that exceed your expectations</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;