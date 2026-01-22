'use client';
import { Section } from './ui/Section';
import { Button } from './ui/Button';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

type BookingType = 'tour' | 'car' | 'flight';

export const Booking = () => {
  const [activeType, setActiveType] = useState<BookingType>('tour');
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: any) => {
    setLoading(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: activeType, ...data }),
      });
      if (res.ok) {
        alert('Booking request received! We will contact you shortly.');
        reset();
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      alert('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section id="booking" title="Book Your Experience" subtitle="Unified booking for tours, cars, and flights.">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="flex border-b border-gray-100">
          {(['tour', 'car', 'flight'] as BookingType[]).map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`flex-1 py-4 text-sm font-medium uppercase tracking-wider transition-colors ${
                activeType === type ? 'bg-primary-50 text-primary-600 border-b-2 border-primary-600' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
              }`}
            >
              {type === 'tour' ? 'Tours & Safaris' : type === 'car' ? 'Rent a Car' : 'Book Flights'}
            </button>
          ))}
        </div>

        <div className="p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Full Name</label>
                <input {...register("name", { required: true })} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Email Address</label>
                <input {...register("email", { required: true })} type="email" className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="john@example.com" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Phone Number</label>
                <input {...register("phone", { required: true })} type="tel" className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="+254 700 000 000" />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Travel Date</label>
                <input {...register("date", { required: true })} type="date" className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" />
            </div>

            {activeType === 'tour' && (
                <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Select Tour Package (Optional)</label>
                    <select {...register("package")} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option value="">-- Select a Package --</option>
                        <option value="maasai-mara">Maasai Mara Safari</option>
                        <option value="coastal">Coastal Paradise</option>
                        <option value="nairobi">Nairobi City Tour</option>
                        <option value="custom">Custom Itinerary</option>
                    </select>
                </div>
            )}

            {activeType === 'car' && (
                <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-gray-700">Vehicle Type</label>
                    <select {...register("vehicle")} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500">
                        <option value="sedan">Sedan (Economy)</option>
                        <option value="suv">SUV (4x4)</option>
                        <option value="van">Tour Van</option>
                        <option value="bus">Bus (Group)</option>
                    </select>
                </div>
            )}

             {activeType === 'flight' && (
                <>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Departure City</label>
                        <input {...register("from")} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="Nairobi" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">Destination</label>
                        <input {...register("to")} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="Mombasa" />
                    </div>
                </>
            )}

            <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-gray-700">Additional Details / Special Requests</label>
                <textarea {...register("message")} rows={3} className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500" placeholder="Number of passengers, specific requirements..." />
            </div>

            <div className="md:col-span-2">
                <Button type="submit" className="w-full" size="lg" disabled={loading}>
                    {loading ? 'Processing...' : 'Submit Booking Request'}
                </Button>
            </div>
          </form>
        </div>
      </div>
    </Section>
  );
};
