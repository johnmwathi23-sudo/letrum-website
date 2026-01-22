'use client';
import Link from 'next/link';
import { Button } from './ui/Button';

interface HeroProps {
  data: {
    title: string;
    subtitle: string;
    backgroundImage: string;
    ctaText: string;
  };
}

export const Hero = ({ data }: HeroProps) => {
  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-white overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url('${data.backgroundImage}')`,
        }}
      >
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            {data.title}
          </h1>
          <p className="text-xl text-gray-700 leading-relaxed">
            {data.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button size="lg" onClick={() => document.getElementById('tours')?.scrollIntoView({ behavior: 'smooth' })}>
              {data.ctaText}
            </Button>
            <Button variant="outline" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
