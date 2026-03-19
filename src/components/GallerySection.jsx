import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";
import galleryBathroom from "@/assets/gallery-bathroom.jpg";
import galleryGuesthouse from "@/assets/gallery-guesthouse.jpg";
import galleryResidential from "@/assets/gallery-residential.jpg";
import galleryWardrobe from "@/assets/gallery-wardrobe.jpg";

const GallerySection = () => {
  const [filter, setFilter] = useState("all");

  const galleryItems = [
    {
      id: 1,
      image: galleryBathroom,
      title: "Bathroom Deep Clean",
      category: "residential",
      description: "Complete bathroom transformation with tile cleaning and sanitization",
      beforeAfter: "After"
    },
    {
      id: 2,
      image: galleryGuesthouse,
      title: "Guest House Refresh",
      category: "guesthouse",
      description: "Professional guest room cleaning with fresh linens and detail work",
      beforeAfter: "After"
    },
    {
      id: 3,
      image: galleryResidential,
      title: "Living Room Cleaning",
      category: "residential",
      description: "Comprehensive living space cleaning with carpet care and dusting",
      beforeAfter: "After"
    },
    {
      id: 4,
      image: galleryBathroom,
      title: "Office Space Cleaning",
      category: "commercial",
      description: "Professional office environment cleaning and sanitization",
      beforeAfter: "After"
    },
    {
      id: 5,
      image: galleryGuesthouse,
      title: "Event Venue Setup",
      category: "event",
      description: "Pre-event cleaning and setup for special occasions",
      beforeAfter: "After"
    },
    {
      id: 6,
      image: galleryResidential,
      title: "Move-in Ready Home",
      category: "movein",
      description: "Complete move-in cleaning service with deep sanitization",
      beforeAfter: "After"
    },
     {
      id: 7,
      image: galleryWardrobe,
      title: "Wardrobe Cleaning",
      category: "residential",
      description:
        "We deep clean and deodorize your wardrobe to protect your clothes",
      beforeAfter: "After",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "residential", label: "Residential" },
    { id: "guesthouse", label: "Guest House" },
    { id: "commercial", label: "Commercial" },
    { id: "event", label: "Events" },
    { id: "movein", label: "Move-in/out" }
  ];

  const filteredItems = filter === "all" 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="gallery" className="py-20 bg-subtle scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Our Work Gallery
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            See the difference our professional cleaning services make. Every
            project showcases our commitment to excellence and attention to
            detail.
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={filter === category.id ? "default" : "outline"}
                onClick={() => setFilter(category.id)}
                className={
                  filter === category.id
                    ? "bg-primary hover:bg-primary-dark text-primary-foreground"
                    : "border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                }
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <Card
              key={item.id}
              className="group overflow-hidden border-0 shadow-brand hover:shadow-lg transition-smooth"
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-smooth"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />
                <Badge className="absolute top-4 right-4 bg-success text-success-foreground">
                  {item.beforeAfter}
                </Badge>
                <div className="absolute bottom-4 left-4 right-4 text-white transform translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-smooth">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">View Details</span>
                    <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="capitalize">
                    {item.category}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={scrollToContact}
                    className="text-primary hover:text-primary-dark"
                  >
                    Get Similar Service
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Ready to Transform Your Space?
            </h3>
            <p className="text-lg mb-8 opacity-90">
              Join hundreds of satisfied customers who trust Bamcare for their
              cleaning needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-white text-primary hover:bg-primary hover:text-white px-8"
              >
                Schedule Your Cleaning
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open("https://wa.me/2348126760875")}
                className="border-white text-blue-500 hover:bg-primary hover:text-white justify-start px-8"
              >
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;