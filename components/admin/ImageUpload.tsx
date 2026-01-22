'use client';
import { useState } from 'react';
import { Button } from '../ui/Button';
import Image from 'next/image';

interface ImageUploadProps {
  currentImage: string;
  onImageChange: (url: string) => void;
  label?: string;
}

export const ImageUpload = ({ currentImage, onImageChange, label = "Image" }: ImageUploadProps) => {
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });
      const data = await res.json();
      if (data.url) {
        onImageChange(data.url);
      } else {
        alert('Upload failed');
      }
    } catch (err) {
      console.error(err);
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <div className="flex items-center gap-4">
        <div className="relative w-24 h-24 border rounded-md overflow-hidden bg-gray-50">
          {currentImage ? (
             <Image src={currentImage} alt="Preview" fill className="object-cover" />
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400 text-xs">No Image</div>
          )}
        </div>
        <div className="flex-1">
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
            disabled={uploading}
          />
          {uploading && <p className="text-xs text-blue-500 mt-1">Uploading...</p>}
        </div>
      </div>
    </div>
  );
};
