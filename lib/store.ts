import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'site-data.json');
const bookingsFilePath = path.join(process.cwd(), 'data', 'bookings.json');

export interface SiteData {
  hero: {
    title: string;
    subtitle: string;
    backgroundImage: string;
    ctaText: string;
  };
  about: {
    title: string;
    content: string[];
    image: string;
    features: string[];
  };
  tours: {
    id: string;
    title: string;
    description: string;
    price: string;
    duration: string;
    image: string;
    features: string[];
  }[];
  offers: {
    id: string;
    title: string;
    excerpt: string;
    date: string;
    category: string;
    image: string;
  }[];
}

export interface Booking {
  id: string;
  customer: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  message: string;
}

export function getSiteData(): SiteData {
  if (!fs.existsSync(dataFilePath)) {
    throw new Error('Data file not found');
  }
  const fileContent = fs.readFileSync(dataFilePath, 'utf-8');
  return JSON.parse(fileContent);
}

export function updateSiteData(newData: SiteData) {
  fs.writeFileSync(dataFilePath, JSON.stringify(newData, null, 2), 'utf-8');
}

export function getBookings(): Booking[] {
  if (!fs.existsSync(bookingsFilePath)) {
    return [];
  }
  const fileContent = fs.readFileSync(bookingsFilePath, 'utf-8');
  return JSON.parse(fileContent);
}

export function addBooking(booking: Booking) {
  const bookings = getBookings();
  bookings.unshift(booking);
  fs.writeFileSync(bookingsFilePath, JSON.stringify(bookings, null, 2), 'utf-8');
}

export function updateBookingStatus(id: string, status: Booking['status']) {
  const bookings = getBookings();
  const booking = bookings.find(b => b.id === id);
  if (booking) {
    booking.status = status;
    fs.writeFileSync(bookingsFilePath, JSON.stringify(bookings, null, 2), 'utf-8');
  }
}
