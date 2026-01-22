import { NextResponse } from 'next/server';
import { getBookings, addBooking, Booking } from '@/lib/store';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Construct booking object
    const newBooking: Booking = {
        id: 'BK' + Date.now(),
        customer: body.name,
        email: body.email,
        phone: body.phone,
        service: body.type === 'tour' ? `Tour: ${body.package}` : body.type === 'car' ? `Car: ${body.vehicle}` : `Flight: ${body.from} to ${body.to}`,
        date: body.date,
        status: 'Pending',
        message: body.message || ''
    };

    addBooking(newBooking);
    
    return NextResponse.json({ success: true, message: 'Booking received successfully' });
  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json({ success: false, message: 'Invalid request' }, { status: 400 });
  }
}

export async function GET() {
  const bookings = getBookings();
  return NextResponse.json(bookings);
}
