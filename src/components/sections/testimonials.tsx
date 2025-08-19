"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

const testimonials = [
  {
    name: "Aisha Mohammed",
    title: "CEO, Kijiji Coffee",
    quote: "Savanna Edge transformed our brand. Their team's creativity and dedication are unparalleled. They truly understood our vision and brought it to life with stunning results.",
    avatar: "https://placehold.co/100x100.png",
    hint: "woman portrait"
  },
  {
    name: "David Chen",
    title: "Founder, Zanzi Resorts",
    quote: "The website Savanna Edge developed for us has significantly boosted our bookings. It's not just beautiful; it's a powerful marketing tool. A pleasure to work with them.",
    avatar: "https://placehold.co/100x100.png",
    hint: "man portrait"
  },
  {
    name: "Fatima Juma",
    title: "Director, Twiga Logistics",
    quote: "Their data-driven approach to digital marketing delivered tangible results. Our online presence has never been stronger. Highly recommended for any business looking to grow.",
    avatar: "https://placehold.co/100x100.png",
    hint: "woman smiling"
  },
];

const TestimonialsSection = () => {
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
    <section id="testimonials" className="py-20 lg:py-32 bg-background">
      <div
        ref={ref}
        className={cn(
          "container mx-auto px-4 sm:px-6 lg:px-8",
          animationClasses,
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        )}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary tracking-tight">What Our Clients Say</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
            We're proud to have partnered with amazing brands. Here's what they think of us.
          </p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="border-none shadow-none bg-transparent">
                    <CardContent className="flex flex-col items-center justify-center p-6 text-center">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.name}
                        width={100}
                        height={100}
                        data-ai-hint={testimonial.hint}
                        className="rounded-full mb-6 ring-4 ring-primary/20"
                      />
                      <blockquote className="text-xl lg:text-2xl font-medium mb-6 max-w-2xl">
                        "{testimonial.quote}"
                      </blockquote>
                      <div className="font-bold text-lg">{testimonial.name}</div>
                      <div className="text-muted-foreground">{testimonial.title}</div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden sm:flex" />
          <CarouselNext className="hidden sm:flex" />
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
