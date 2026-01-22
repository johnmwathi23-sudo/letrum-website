'use client';
import { DataTable } from '@/components/admin/DataTable';

export default function PostsPage() {
  const data = [
    { title: '5 Reasons to Visit Mara', category: 'Tips', date: '2024-01-15', status: 'Published' },
  ];
  return <DataTable title="Blog Posts & Offers" columns={['Title', 'Category', 'Date', 'Status']} data={data} onAdd={() => alert('Add Post Modal')} />;
}
