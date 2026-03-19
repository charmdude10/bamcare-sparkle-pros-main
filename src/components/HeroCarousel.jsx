import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Phone,
  MessageCircle,
} from "lucide-react";
import heroImage1 from "@/assets/hero-cleaning-1.jpg";
import heroImage2 from "@/assets/hero-cleaning-2.jpg";
import heroImage3 from "@/assets/hero-cleaning-3.jpg";

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: heroImage1,
      title: "Professional Cleaning Services",
      subtitle: "Transform Your Space with Expert Care",
    },
    {
      image: heroImage2,
      title: "Spotless Results, Every Time",
      subtitle: "Before & After Excellence You Can Trust",
    },
    {
      image: heroImage3,
      title: "Reliable & Professional Team",
      subtitle: "Your Satisfaction is Our Priority",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative h-[calc(100vh-4rem)] overflow-hidden"
    >
      {/* Carousel Images */}
      <div className="relative w-full h-full">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/50 to-transparent" />
          </div>
        ))}
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl text-white">
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span className="text-sm opacity-90">
                Trusted by 500+ Happy Customers
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl font-bold mb-4 leading-tight">
              <span className="text-white">Bamcare</span>{" "}
              <span className="text-accent-light">Cleaning Service</span>
            </h1>

            <p className="text-xl md:text-2xl mb-6 opacity-90 leading-relaxed">
              {slides[currentSlide].subtitle}
            </p>

            <div className="flex items-center space-x-2 mb-8">
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-lg">Affordable Rates</span>
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-lg">Reliable Team</span>
              <div className="w-2 h-2 bg-accent rounded-full"></div>
              <span className="text-lg">Satisfying Results</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={scrollToContact}
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-6 shadow-glow"
              >
                Get Free Quote
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.open("tel:+2348126760875")}
                className="border-white text-blue-500 hover:bg-primary hover:text-white justify-start text-lg px-8 py-6"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call Now
              </Button>
              <Button
                size="lg"
                onClick={() => window.open("https://wa.me/2348126760875")}
                className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-6"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-smooth"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full transition-smooth"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-smooth ${
              index === currentSlide ? "bg-white" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroCarousel;
