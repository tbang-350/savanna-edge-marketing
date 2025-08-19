"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowDown } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <Image
          src="https://images.pexels.com/photos/1143511/pexels-photo-1143511.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Creative process with paint"
          layout="fill"
          objectFit="cover"
          className="grayscale"
          data-ai-hint="artist painting"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 text-shadow-lg animate-fade-in-down">
          Crafting Digital Excellence
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl max-w-3xl mx-auto text-neutral-200 mb-8 animate-fade-in-up">
          We are a Tanzanian digital agency weaving global-standard creative solutions for ambitious brands.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg" className="btn-gradient rounded-full text-lg px-8 py-6 shadow-lg transition-transform hover:scale-105">
            <Link href="#portfolio">View Our Work</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full text-lg px-8 py-6 bg-transparent border-2 border-white text-white hover:bg-white hover:text-black transition-all shadow-lg hover:scale-105">
            <Link href="#contact">Contact Us</Link>
          </Button>
        </div>
      </div>
      <div className="absolute bottom-10 z-20 animate-bounce">
        <Link href="#about">
          <ArrowDown className="w-8 h-8 text-white/70" />
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
