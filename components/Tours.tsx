import { Section } from './ui/Section';
import { Button } from './ui/Button';
import Image from 'next/image';

interface ToursProps {
  data: {
    id: string;
    title: string;
    description: string;
    price: string;
    duration: string;
    image: string;
    features: string[];
  }[];
}

export const Tours = ({ data }: ToursProps) => {
  return (
    <Section id="tours" title="Popular Tours & Packages" light={false}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {data.map((tour, index) => (
          <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow border border-gray-100 flex flex-col group">
            <div className="relative h-48 overflow-hidden">
               <Image 
                 src={tour.image} 
                 alt={tour.title} 
                 fill 
                 className="object-cover group-hover:scale-105 transition-transform duration-500"
               />
            </div>
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">{tour.title}</h3>
                <span className="text-primary-600 font-bold bg-primary-50 px-3 py-1 rounded-full text-sm">{tour.price}</span>
              </div>
              <p className="text-gray-500 mb-6 text-sm font-medium">{tour.duration}</p>
              <ul className="space-y-2 mb-8 flex-1">
                {tour.features.map((feature, i) => (
                  <li key={i} className="text-gray-600 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-primary-400 rounded-full" /> {feature}
                  </li>
                ))}
              </ul>
              <Button className="w-full">Book Now</Button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-12 text-center">
        <Button variant="outline">View All Packages</Button>
      </div>
    </Section>
  );
};
