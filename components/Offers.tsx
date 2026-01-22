import { Section } from './ui/Section';
import Link from 'next/link';
import Image from 'next/image';

interface OffersProps {
  data: {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    category: string;
    image: string;
  }[];
}

export const Offers = ({ data }: OffersProps) => {
  return (
    <Section id="offers" title="Latest Offers & Blog" light={false}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {data.map((post, index) => (
          <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow flex flex-col">
            <div className="relative h-48">
              <Image 
                src={post.image} 
                alt={post.title} 
                fill 
                className="object-cover"
              />
            </div>
            <div className="p-6 flex flex-col flex-1">
              <span className="text-xs font-bold text-primary-600 uppercase tracking-wide">{post.category}</span>
              <h3 className="text-xl font-bold text-gray-900 mt-2 mb-3">{post.title}</h3>
              <p className="text-gray-600 mb-4 flex-1">{post.excerpt}</p>
              <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-50">
                  <span className="text-sm text-gray-400">{post.date}</span>
                  <Link href="#" className="text-primary-600 font-medium hover:text-primary-700">Read More &rarr;</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};
