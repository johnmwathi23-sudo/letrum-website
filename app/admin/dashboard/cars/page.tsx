'use client';
import { DataTable } from '@/components/admin/DataTable';

export default function CarsPage() {
  const data = [
    { model: 'Toyota Prado', type: 'SUV', plate: 'KDC 123A', status: 'Available' },
    { model: 'Toyota Axio', type: 'Sedan', plate: 'KDD 456B', status: 'Rented' },
  ];
  return <DataTable title="Vehicle Inventory" columns={['Model', 'Type', 'Plate', 'Status']} data={data} onAdd={() => alert('Add Car Modal')} />;
}
