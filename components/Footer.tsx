import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="space-y-4">
                <h3 className="text-2xl font-bold text-primary-700">Letrum Agency</h3>
                <p className="text-gray-600">
                    Your trusted partner for tours, car rentals, and logistics in Kenya.
                </p>
                <div className="flex gap-4 text-gray-400">
                    <Link href="#" className="hover:text-primary-600"><Facebook size={20}/></Link>
                    <Link href="#" className="hover:text-primary-600"><Twitter size={20}/></Link>
                    <Link href="#" className="hover:text-primary-600"><Instagram size={20}/></Link>
                    <Link href="#" className="hover:text-primary-600"><Linkedin size={20}/></Link>
                </div>
            </div>
            
            <div>
                <h4 className="font-bold text-gray-900 mb-4">Services</h4>
                <ul className="space-y-2 text-gray-600">
                    <li><Link href="#tours" className="hover:text-primary-600">Tours & Safaris</Link></li>
                    <li><Link href="#services" className="hover:text-primary-600">Car Rental</Link></li>
                    <li><Link href="#services" className="hover:text-primary-600">Airport Transfers</Link></li>
                    <li><Link href="#services" className="hover:text-primary-600">Flight Booking</Link></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-gray-900 mb-4">Company</h4>
                <ul className="space-y-2 text-gray-600">
                    <li><Link href="#about" className="hover:text-primary-600">About Us</Link></li>
                    <li><Link href="#contact" className="hover:text-primary-600">Contact</Link></li>
                    <li><Link href="#" className="hover:text-primary-600">Careers</Link></li>
                    <li><Link href="#" className="hover:text-primary-600">Privacy Policy</Link></li>
                </ul>
            </div>

            <div>
                <h4 className="font-bold text-gray-900 mb-4">Contact</h4>
                <ul className="space-y-2 text-gray-600">
                    <li>Nairobi, Kenya</li>
                    <li>+254 700 000 000</li>
                    <li>info@letrumagency.co.ke</li>
                </ul>
            </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Letrum Agency Limited. All rights reserved.</p>
            <Link href="/admin/login" className="text-xs text-gray-400 hover:text-primary-600">Admin Login</Link>
        </div>
      </div>
    </footer>
  );
};
