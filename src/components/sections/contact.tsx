"use client";

import { useEffect, useRef, useState } from "react";
import Link from 'next/link';
import { cn } from "@/lib/utils";
import { Button } from '@/components/ui/button';

const ContactSection = () => {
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
    <section id="contact" className="py-20 lg:py-32 bg-secondary">
      <div
        ref={ref}
        style={{
            backgroundImage: "url('https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')",
            backgroundAttachment: "fixed",
            backgroundPosition: "center",
            backgroundSize: "cover",
            backgroundRepeat: "no-repeat",
        }}
        className={cn(
          "relative text-center text-primary-foreground py-20 lg:py-32",
          animationClasses,
          isVisible ? "opacity-100" : "opacity-0"
        )}
      >
        <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              Have a project in mind?
            </h2>
            <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8 text-primary-foreground/90">
              Let's create something extraordinary together. Reach out to us and we'll get back to you soon.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 rounded-full text-lg px-8 py-6 shadow-lg transition-transform hover:scale-105">
                <Link href="mailto:hello@savannaedge.com">Start a Conversation</Link>
            </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
