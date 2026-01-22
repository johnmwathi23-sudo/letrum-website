import { Section } from './ui/Section';
import Image from 'next/image';

interface AboutProps {
  data: {
    title: string;
    content: string[];
    image: string;
    features: string[];
  };
}

export const About = ({ data }: AboutProps) => {
  return (
    <Section id="about" title={data.title} light={false}>
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1 space-y-6 text-lg text-gray-700">
          {data.content.map((paragraph, index) => (
            <p key={index} dangerouslySetInnerHTML={{ __html: paragraph.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
          ))}
        </div>
        <div className="flex-1 space-y-6">
            <div className="relative h-64 rounded-2xl overflow-hidden shadow-md">
                <Image 
                    src={data.image} 
                    alt="Letrum Agency Travel Van" 
                    fill 
                    className="object-cover"
                />
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-primary-100">
            <h3 className="text-2xl font-bold text-primary-800 mb-4">Why Choose Us?</h3>
            <ul className="space-y-4">
                {data.features.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary-500" />
                    {item}
                </li>
                ))}
            </ul>
            </div>
        </div>
      </div>
    </Section>
  );
};
