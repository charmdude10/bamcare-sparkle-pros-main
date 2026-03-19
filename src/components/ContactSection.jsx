import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Star,
  Send,
} from "lucide-react";

const publick = "Gnzp43sH5v4D_2mlV";
const serviceId = "service_v0nnb3x";
const templateId = "template_2qrouns";

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    emailjs
      .send(
        // import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        // import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        serviceId,
        templateId,

        {
          from_name: formData.name,
          to_name: "Bamcare Team",
          from_email: formData.email,
          to_email: "bamienterprise@gmail.com",
          FullName: formData.name,
          PhoneNumber: formData.phone,
          serviceType: formData.service,
          message: formData.message,
        },
        // import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
        publick,
      )
      .then(
        () => {
          setIsSubmitting(false);
          toast({
            title: "Message Sent Successfully!",
            description:
              "We'll get back to you within 24 hours with a detailed quote.",
          });

          setFormData({
            name: "",
            email: "",
            phone: "",
            service: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error(error);

          alert("Ahh, something went wrong. Please try again.");
        },
      );
  };

  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Call Us",
      value: "+234 812 676 0875",
      action: "tel:+2348126760875",
      buttonText: "Call Now",
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "WhatsApp",
      value: "+234 812 676 0875",
      action: "https://wa.me/2348126760875",
      buttonText: "Chat Now",
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      value: "bamienterprise@gmail.com",
      action: "mailto:bamienterprise@gmail.com",
      buttonText: "Send Email",
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Location",
      value: "Lagos, Nigeria",
      action: "",
      buttonText: "Get Directions",
    },
  ];

  const businessHours = [
    { day: "Monday - Friday", hours: "8:00 AM - 6:00 PM" },
    { day: "Saturday", hours: "9:00 AM - 5:00 PM" },
    { day: "Sunday", hours: "10:00 AM - 4:00 PM" },
  ];

  return (
    <section id="contact" className="py-20 scroll-mt-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Get Your Free Quote Today
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to experience the Bamcare difference? Contact us for a
            personalized cleaning solution tailored to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-brand">
              <CardHeader>
                <CardTitle className="text-2xl text-primary flex items-center">
                  <Send className="w-6 h-6 mr-2" />
                  Request Free Quote
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Full Name *
                      </label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Enter your full name"
                        required
                        className="border-border focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your.email@example.com"
                        required
                        className="border-border focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number *
                      </label>
                      <Input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+234 xxx xxx xxxx"
                        required
                        className="border-border focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Service Type *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                      >
                        <option value="">Select a service</option>
                        <option value="guest-house-cleaning">
                          Guest House Cleaning
                        </option>
                        <option value="event-cleaning">Event Cleaning</option>
                        <option value="private-house-cleaning">
                          Private House Cleaning
                        </option>
                        <option value="residential-cleaning">
                          Residential Cleaning
                        </option>
                        <option value="post-construction-cleaning">
                          Post-Construction Cleaning
                        </option>
                        <option value="move-in-out-cleaning">
                          Move-In/Move-Out Cleaning
                        </option>
                        <option value="custom-cleanng">
                          Custom Service Cleaning
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Additional Details
                    </label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us more about your cleaning needs, property size, frequency, special requirements..."
                      rows={4}
                      className="border-border focus:ring-primary"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary hover:bg-primary-dark text-primary-foreground py-6 text-lg"
                  >
                    {isSubmitting ? "Sending..." : "Get Free Quote"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            {/* Contact Methods */}
            <div className="space-y-4">
              {contactMethods.map((method, index) => (
                <Card
                  key={index}
                  className="border-0 shadow-brand hover:shadow-lg transition-smooth"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-lg text-white">
                        {method.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-foreground">
                          {method.title}
                        </h3>
                        <p className="text-muted-foreground">{method.value}</p>
                      </div>
                    </div>
                    {method.action && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(method.action)}
                        className="w-full mt-4 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        {method.buttonText}
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Business Hours */}
            <Card className="border-0 shadow-brand">
              <CardHeader>
                <CardTitle className="text-lg text-primary flex items-center">
                  <Clock className="w-5 h-5 mr-2" />
                  Business Hours
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {businessHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between">
                      <span className="text-foreground font-medium">
                        {schedule.day}
                      </span>
                      <span className="text-muted-foreground">
                        {schedule.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Testimonial */}
            <Card className="border-0 shadow-brand bg-gradient-to-br from-primary to-secondary text-white">
              <CardContent className="p-6">
                <div className="flex space-x-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-sm mb-3 opacity-90">
                  "Bamcare transformed our home! Professional, reliable, and the
                  results were amazing. Highly recommend their services!"
                </p>
                <p className="text-xs opacity-75">- Sarah M., Lagos</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
