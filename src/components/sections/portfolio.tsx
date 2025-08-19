"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Kijiji Coffee",
    category: "Branding",
    image: "https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "data-ai-hint": "coffee branding"
  },
  {
    title: "Zanzi Resorts",
    category: "Web Design",
    image: "https://images.pexels.com/photos/164595/pexels-photo-164595.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "data-ai-hint": "hotel room"
  },
  {
    title: "Twiga Logistics",
    category: "Web App",
    image: "https://cdn.pixabay.com/photo/2017/06/20/22/14/man-2425121_1280.jpg",
    "data-ai-hint": "logistics planning"
  },
  {
    title: "Safari Adventures",
    category: "Marketing",
    image: "https://images.pexels.com/photos/145537/pexels-photo-145537.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    "data-ai-hint": "safari jeep"
  },
];

const PortfolioSection = () => {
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
    <section id="portfolio" className="py-20 lg:py-32 bg-secondary">
      <div
        ref={ref}
        className={cn(
          "container mx-auto px-4 sm:px-6 lg:px-8",
          animationClasses,
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary tracking-tight">Our Work</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
            A glimpse into the brands we’ve helped build and the problems we’ve solved.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <Link href="#" key={index}>
              <Card className="group block overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
                <div className="relative">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={project['data-ai-hint']}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 text-white">
                    <Badge variant="secondary" className="mb-2 bg-primary/80 text-primary-foreground">{project.category}</Badge>
                    <h3 className="text-2xl lg:text-3xl font-bold">{project.title}</h3>
                  </div>
                  <div className="absolute top-4 right-4 bg-background/80 text-foreground p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
