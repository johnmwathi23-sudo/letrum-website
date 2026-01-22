import { Section } from './ui/Section';
import { Button } from './ui/Button';
import { MapPin, Phone, Mail } from 'lucide-react';

export const Contact = () => {
  return (
    <Section id="contact" title="Contact Us" subtitle="Get in touch for personalized travel planning.">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                    <MapPin size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-900">Our Office</h3>
                    <p className="text-gray-600">Nairobi, Kenya<br/>(Full Address Here)</p>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                    <Phone size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-900">Phone & WhatsApp</h3>
                    <p className="text-gray-600">+254 700 000 000</p>
                    <p className="text-gray-600">+254 700 000 001</p>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600 shrink-0">
                    <Mail size={20} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-900">Email</h3>
                    <p className="text-gray-600">info@letrumagency.co.ke</p>
                    <p className="text-gray-600">bookings@letrumagency.co.ke</p>
                </div>
            </div>

            <div className="bg-gray-100 h-64 rounded-xl flex items-center justify-center text-gray-500">
                {/* Map Placeholder */}
                Map Integration Placeholder
            </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Send us a Message</h3>
            <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                    <input type="text" placeholder="Last Name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                </div>
                <input type="email" placeholder="Email Address" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                <textarea rows={4} placeholder="Your Message" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500" />
                <Button className="w-full" size="lg">Send Message</Button>
            </form>
        </div>
      </div>
    </Section>
  );
};
