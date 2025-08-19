"use client";

import { useEffect, useRef, useState } from "react";
import { Palette, Code, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    icon: Palette,
    title: "Branding & Identity",
    description: "We forge unforgettable brand identities, from logos to complete visual systems that resonate with your audience.",
  },
  {
    icon: Code,
    title: "Web Design & Development",
    description: "Creating sleek, high-performance websites and web applications that offer seamless user experiences.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description: "Driving growth through data-informed marketing strategies, including SEO, content, and social media campaigns.",
  },
];

const ServicesSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  const animationClasses = "transition-all duration-1000 ease-in-out";

  return (
    <section id="services" className="py-20 lg:py-32 bg-background">
      <div
        ref={ref}
        className={cn(
          "container mx-auto px-4 sm:px-6 lg:px-8 text-center",
          animationClasses,
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <h2 className="text-3xl lg:text-4xl font-bold text-primary tracking-tight">Our Services</h2>
        <p className="mt-4 mb-12 text-lg max-w-2xl mx-auto text-muted-foreground">
          We deliver a comprehensive suite of digital services designed to elevate your brand.
        </p>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="text-left p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-t-4 border-primary"
            >
              <CardHeader className="p-0">
                <div className="bg-primary/10 text-primary w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <service.icon className="w-8 h-8" />
                </div>
                <CardTitle className="text-2xl font-bold tracking-tight">{service.title}</CardTitle>
              </CardHeader>
              <CardDescription className="mt-4 text-base">
                {service.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
