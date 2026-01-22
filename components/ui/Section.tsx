import React from 'react';

interface SectionProps {
  id: string;
  className?: string;
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  light?: boolean; // toggle background
}

export const Section = ({ id, className = '', children, title, subtitle, light = true }: SectionProps) => {
  return (
    <section id={id} className={`py-20 ${light ? 'bg-white' : 'bg-primary-50'} ${className}`}>
      <div className="container mx-auto px-4 md:px-6">
        {(title || subtitle) && (
          <div className="mb-12 text-center">
            {title && <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-4">{title}</h2>}
            {subtitle && <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
};
