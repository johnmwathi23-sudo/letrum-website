'use client';
import { DataTable } from '@/components/admin/DataTable';

export default function ToursPage() {
  const data = [
    { title: 'Maasai Mara', price: '$450', duration: '3 Days', status: 'Active' },
    { title: 'Coastal Holiday', price: '$600', duration: '5 Days', status: 'Active' },
  ];
  return <DataTable title="Tours & Packages" columns={['Title', 'Price', 'Duration', 'Status']} data={data} onAdd={() => alert('Add Tour Modal')} />;
}
