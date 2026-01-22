'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/Button';
import { ImageUpload } from '@/components/admin/ImageUpload';
import { SiteData } from '@/lib/store';
import { Loader2, Plus, Trash2, Save } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'hero' | 'about' | 'tours' | 'offers' | 'bookings'>('overview');
  const [data, setData] = useState<SiteData | null>(null);
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Promise.all([
      fetch('/api/content').then(res => res.json()),
      fetch('/api/bookings').then(res => res.json())
    ])
    .then(([siteData, bookingsData]) => {
      setData(siteData);
      setBookings(bookingsData);
      setLoading(false);
    })
    .catch(err => {
      console.error('Failed to load data', err);
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    if (!data) return;
    setSaving(true);
    try {
      const res = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        alert('Changes saved successfully!');
      } else {
        alert('Failed to save changes.');
      }
    } catch (err) {
      console.error(err);
      alert('Error saving data.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="flex h-screen items-center justify-center"><Loader2 className="animate-spin h-8 w-8 text-primary-600" /></div>;
  if (!data) return <div className="text-center p-8">Failed to load data.</div>;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="bg-white shadow-sm border-b sticky top-0 z-30">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">Admin Dashboard</h1>
          <div className="flex gap-4">
             <Button variant="outline" size="sm" onClick={() => window.open('/', '_blank')}>View Site</Button>
             <Button size="sm" onClick={handleSave} disabled={saving} className="flex gap-2">
                {saving ? <Loader2 className="animate-spin w-4 h-4" /> : <Save className="w-4 h-4" />}
                Save Changes
             </Button>
          </div>
        </div>
        <div className="container mx-auto px-4 overflow-x-auto">
          <div className="flex space-x-6">
            {['overview', 'bookings', 'hero', 'about', 'tours', 'offers'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-5xl">
        
        {activeTab === 'overview' && (
           <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800">Overview</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {['Total Bookings', 'Active Tours', 'Fleet Size', 'Blog Posts'].map((item, i) => (
                    <div key={i} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                        <h3 className="text-gray-500 text-sm font-medium uppercase">{item}</h3>
                        <p className="text-3xl font-bold text-gray-900 mt-2">
                            {i === 0 ? bookings.length : i === 1 ? data.tours.length : i === 3 ? data.offers.length : 12}
                        </p>
                    </div>
                ))}
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Bookings</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-100 text-gray-500 text-sm">
                                <th className="py-3 px-4">ID</th>
                                <th className="py-3 px-4">Customer</th>
                                <th className="py-3 px-4">Service</th>
                                <th className="py-3 px-4">Date</th>
                                <th className="py-3 px-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.slice(0, 5).map((booking: any) => (
                                <tr key={booking.id} className="border-b border-gray-50 hover:bg-gray-50">
                                    <td className="py-3 px-4 text-xs font-mono">{booking.id.substring(0, 8)}...</td>
                                    <td className="py-3 px-4">{booking.customer}</td>
                                    <td className="py-3 px-4 text-sm truncate max-w-[150px]">{booking.service}</td>
                                    <td className="py-3 px-4 whitespace-nowrap">{booking.date}</td>
                                    <td className="py-3 px-4">
                                      <span className={`px-2 py-1 rounded-full text-xs ${
                                        booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' : 
                                        booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-700' :
                                        booking.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'
                                      }`}>
                                        {booking.status}
                                      </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
              </div>
           </div>
        )}

        {activeTab === 'bookings' && (
           <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-800">Manage Bookings</h2>
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm font-semibold">
                                <th className="py-4 px-6">ID</th>
                                <th className="py-4 px-6">Customer Info</th>
                                <th className="py-4 px-6">Service Details</th>
                                <th className="py-4 px-6">Date</th>
                                <th className="py-4 px-6">Status</th>
                                <th className="py-4 px-6">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {bookings.map((booking: any) => (
                                <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="py-4 px-6 text-xs font-mono text-gray-500">{booking.id}</td>
                                    <td className="py-4 px-6">
                                        <div className="font-medium text-gray-900">{booking.customer}</div>
                                        <div className="text-sm text-gray-500">{booking.email}</div>
                                        <div className="text-sm text-gray-500">{booking.phone}</div>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="text-sm font-medium text-gray-900">{booking.service}</div>
                                        {booking.message && (
                                            <div className="text-xs text-gray-500 mt-1 italic max-w-xs">"{booking.message}"</div>
                                        )}
                                    </td>
                                    <td className="py-4 px-6 whitespace-nowrap text-sm text-gray-600">{booking.date}</td>
                                    <td className="py-4 px-6">
                                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                        booking.status === 'Confirmed' ? 'bg-green-100 text-green-800' : 
                                        booking.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                                        booking.status === 'Cancelled' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'
                                      }`}>
                                        {booking.status}
                                      </span>
                                    </td>
                                    <td className="py-4 px-6">
                                        <div className="flex gap-2">
                                            {booking.status === 'Pending' && (
                                                <Button size="sm" className="bg-green-600 hover:bg-green-700 h-8 text-xs" onClick={() => alert('Feature coming soon: Confirm via API')}>
                                                    Confirm
                                                </Button>
                                            )}
                                            <Button variant="outline" size="sm" className="h-8 text-xs text-red-600 border-red-200 hover:bg-red-50">
                                                Cancel
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {bookings.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="py-8 text-center text-gray-500">No bookings found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
              </div>
           </div>
        )}

        {activeTab === 'hero' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border space-y-6">
            <h2 className="text-2xl font-bold mb-4">Hero Section</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input 
                  value={data.hero.title} 
                  onChange={(e) => setData({...data, hero: {...data.hero, title: e.target.value}})}
                  className="mt-1 w-full px-4 py-2 border rounded-md" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Subtitle</label>
                <textarea 
                  value={data.hero.subtitle} 
                  onChange={(e) => setData({...data, hero: {...data.hero, subtitle: e.target.value}})}
                  className="mt-1 w-full px-4 py-2 border rounded-md" 
                  rows={3}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">CTA Text</label>
                <input 
                  value={data.hero.ctaText} 
                  onChange={(e) => setData({...data, hero: {...data.hero, ctaText: e.target.value}})}
                  className="mt-1 w-full px-4 py-2 border rounded-md" 
                />
              </div>
              <ImageUpload 
                currentImage={data.hero.backgroundImage} 
                onImageChange={(url) => setData({...data, hero: {...data.hero, backgroundImage: url}})}
                label="Background Image"
              />
            </div>
          </div>
        )}

        {activeTab === 'about' && (
           <div className="bg-white p-6 rounded-xl shadow-sm border space-y-6">
             <h2 className="text-2xl font-bold mb-4">About Section</h2>
             <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input 
                  value={data.about.title} 
                  onChange={(e) => setData({...data, about: {...data.about, title: e.target.value}})}
                  className="mt-1 w-full px-4 py-2 border rounded-md" 
                />
             </div>
             <ImageUpload 
                currentImage={data.about.image} 
                onImageChange={(url) => setData({...data, about: {...data.about, image: url}})}
                label="Featured Image"
              />
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Content Paragraphs</label>
                {data.about.content.map((p, i) => (
                  <textarea 
                    key={i}
                    value={p}
                    onChange={(e) => {
                      const newContent = [...data.about.content];
                      newContent[i] = e.target.value;
                      setData({...data, about: {...data.about, content: newContent}});
                    }}
                    className="w-full px-4 py-2 border rounded-md mb-2"
                    rows={3}
                  />
                ))}
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Features List</label>
                {data.about.features.map((f, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                     <input 
                        value={f}
                        onChange={(e) => {
                          const newFeatures = [...data.about.features];
                          newFeatures[i] = e.target.value;
                          setData({...data, about: {...data.about, features: newFeatures}});
                        }}
                        className="flex-1 px-4 py-2 border rounded-md"
                     />
                     <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => {
                          const newFeatures = data.about.features.filter((_, idx) => idx !== i);
                          setData({...data, about: {...data.about, features: newFeatures}});
                        }}
                        className="text-red-500 hover:text-red-700"
                     >
                        <Trash2 className="w-4 h-4" />
                     </Button>
                  </div>
                ))}
                <Button 
                   variant="outline" 
                   size="sm" 
                   onClick={() => setData({...data, about: {...data.about, features: [...data.about.features, "New Feature"]}})}
                   className="mt-2"
                >
                   <Plus className="w-4 h-4 mr-2" /> Add Feature
                </Button>
             </div>
           </div>
        )}

        {activeTab === 'tours' && (
          <div className="space-y-6">
             <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Manage Tours</h2>
                <Button onClick={() => setData({
                    ...data, 
                    tours: [...data.tours, { 
                        id: Date.now().toString(), 
                        title: "New Tour", 
                        description: "Description", 
                        price: "$0", 
                        duration: "1 Day", 
                        image: "", 
                        features: ["Feature 1"] 
                    }]
                })}>
                    <Plus className="w-4 h-4 mr-2" /> Add Tour
                </Button>
             </div>
             {data.tours.map((tour, index) => (
               <div key={index} className="bg-white p-6 rounded-xl shadow-sm border">
                 <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-lg">Tour #{index + 1}</h3>
                    <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                             const newTours = data.tours.filter((_, i) => i !== index);
                             setData({...data, tours: newTours});
                        }}
                        className="text-red-500 hover:bg-red-50"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input 
                                value={tour.title}
                                onChange={(e) => {
                                    const newTours = [...data.tours];
                                    newTours[index].title = e.target.value;
                                    setData({...data, tours: newTours});
                                }}
                                className="mt-1 w-full px-4 py-2 border rounded-md"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Price</label>
                            <input 
                                value={tour.price}
                                onChange={(e) => {
                                    const newTours = [...data.tours];
                                    newTours[index].price = e.target.value;
                                    setData({...data, tours: newTours});
                                }}
                                className="mt-1 w-full px-4 py-2 border rounded-md"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Duration</label>
                            <input 
                                value={tour.duration}
                                onChange={(e) => {
                                    const newTours = [...data.tours];
                                    newTours[index].duration = e.target.value;
                                    setData({...data, tours: newTours});
                                }}
                                className="mt-1 w-full px-4 py-2 border rounded-md"
                            />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <ImageUpload 
                            currentImage={tour.image} 
                            onImageChange={(url) => {
                                const newTours = [...data.tours];
                                newTours[index].image = url;
                                setData({...data, tours: newTours});
                            }}
                            label="Tour Image"
                        />
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Features (comma separated)</label>
                            <textarea 
                                value={tour.features.join(', ')}
                                onChange={(e) => {
                                    const newTours = [...data.tours];
                                    newTours[index].features = e.target.value.split(',').map(s => s.trim());
                                    setData({...data, tours: newTours});
                                }}
                                className="mt-1 w-full px-4 py-2 border rounded-md"
                                rows={2}
                            />
                        </div>
                    </div>
                 </div>
               </div>
             ))}
          </div>
        )}

        {activeTab === 'offers' && (
           <div className="space-y-6">
             <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Manage Blog & Offers</h2>
                <Button onClick={() => setData({
                    ...data, 
                    offers: [...data.offers, { 
                        id: Date.now().toString(), 
                        title: "New Post", 
                        excerpt: "Excerpt...", 
                        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }), 
                        category: "News",
                        image: ""
                    }]
                })}>
                    <Plus className="w-4 h-4 mr-2" /> Add Post
                </Button>
             </div>
             {data.offers.map((post, index) => (
               <div key={index} className="bg-white p-6 rounded-xl shadow-sm border">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-bold text-lg">Post #{index + 1}</h3>
                    <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                             const newOffers = data.offers.filter((_, i) => i !== index);
                             setData({...data, offers: newOffers});
                        }}
                        className="text-red-500 hover:bg-red-50"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Title</label>
                            <input 
                                value={post.title}
                                onChange={(e) => {
                                    const newOffers = [...data.offers];
                                    newOffers[index].title = e.target.value;
                                    setData({...data, offers: newOffers});
                                }}
                                className="mt-1 w-full px-4 py-2 border rounded-md"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Category</label>
                            <input 
                                value={post.category}
                                onChange={(e) => {
                                    const newOffers = [...data.offers];
                                    newOffers[index].category = e.target.value;
                                    setData({...data, offers: newOffers});
                                }}
                                className="mt-1 w-full px-4 py-2 border rounded-md"
                            />
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Date</label>
                            <input 
                                value={post.date}
                                onChange={(e) => {
                                    const newOffers = [...data.offers];
                                    newOffers[index].date = e.target.value;
                                    setData({...data, offers: newOffers});
                                }}
                                className="mt-1 w-full px-4 py-2 border rounded-md"
                            />
                        </div>
                    </div>
                    <div className="space-y-4">
                         <ImageUpload 
                            currentImage={post.image} 
                            onImageChange={(url) => {
                                const newOffers = [...data.offers];
                                newOffers[index].image = url;
                                setData({...data, offers: newOffers});
                            }}
                            label="Post Image"
                        />
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Excerpt</label>
                            <textarea 
                                value={post.excerpt}
                                onChange={(e) => {
                                    const newOffers = [...data.offers];
                                    newOffers[index].excerpt = e.target.value;
                                    setData({...data, offers: newOffers});
                                }}
                                className="mt-1 w-full px-4 py-2 border rounded-md"
                                rows={3}
                            />
                        </div>
                    </div>
                 </div>
               </div>
             ))}
           </div>
        )}

      </div>
    </div>
  );
}
