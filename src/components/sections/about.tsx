"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";

const AboutSection = () => {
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
    <section id="about" className="py-20 lg:py-32 bg-secondary">
      <div
        ref={ref}
        className={cn(
          "container mx-auto px-4 sm:px-6 lg:px-8",
          animationClasses,
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <Card className="overflow-hidden rounded-2xl shadow-2xl transform rotate-[-3deg] hover:rotate-0 transition-transform duration-500">
              <Image
                src="https://placehold.co/600x700.png"
                alt="Savanna Creatives Team"
                width={600}
                height={700}
                className="w-full h-auto object-cover"
                data-ai-hint="team meeting"
              />
            </Card>
          </div>
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary tracking-tight">About Us</h2>
            <h3 className="text-4xl lg:text-5xl font-bold tracking-tighter">
              Where Tanzanian Roots Meet Global Ambition.
            </h3>
            <p className="text-lg text-muted-foreground">
              Savanna Edge was born from a desire to put Tanzanian creativity on the world map. Based in the bustling heart of Dar es Salaam, our agency is a melting pot of strategic thinkers, design virtuosos, and digital marketing experts.
            </p>
            <p className="text-lg text-muted-foreground">
              We believe in the power of authentic storytelling and sophisticated design to build brands that not only stand out but also stand for something. Our approach is collaborative, our process is transparent, and our results are exceptional.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
