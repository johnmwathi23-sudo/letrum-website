'use client';
import { DataTable } from '@/components/admin/DataTable';

export default function BookingsPage() {
  const data = [
    { id: 'BK001', customer: 'Alice Smith', service: 'Car Rental', status: 'Confirmed', date: '2024-02-10' },
    { id: 'BK002', customer: 'Bob Jones', service: 'Flight', status: 'Pending', date: '2024-02-12' },
  ];
  return <DataTable title="Manage Bookings" columns={['ID', 'Customer', 'Service', 'Date', 'Status']} data={data} />;
}
