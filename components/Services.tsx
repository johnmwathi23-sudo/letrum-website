import { Section } from './ui/Section';
import { Car, Plane, Map, Briefcase, Calendar } from 'lucide-react';

const services = [
  {
    icon: Map,
    title: "Tours & Safaris",
    description: "Unforgettable adventures across Kenya's most iconic parks and landscapes."
  },
  {
    icon: Car,
    title: "Car Rental",
    description: "A wide range of vehicles from economy sedans to luxury 4x4s for self-drive or chauffeur."
  },
  {
    icon: Plane,
    title: "Flight Booking",
    description: "Domestic and international flight ticketing at the best rates available."
  },
  {
    icon: Briefcase,
    title: "Corporate Travel",
    description: "Comprehensive travel management for businesses, including transfers and accommodation."
  },
  {
    icon: Calendar,
    title: "Custom Planning",
    description: "Tailor-made itineraries designed specifically around your interests and budget."
  }
];

export const Services = () => {
  return (
    <Section id="services" title="Our Services" subtitle="Comprehensive travel and transport solutions tailored for you.">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 hover:border-primary-200 hover:shadow-md transition-all group">
            <div className="w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
              <service.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
            <p className="text-gray-600 leading-relaxed">{service.description}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};
