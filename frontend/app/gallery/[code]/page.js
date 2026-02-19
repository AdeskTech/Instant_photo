'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';

export default function Gallery() {
  const params = useParams();
  const qrCode = params.code;

  const [gallery, setGallery] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedPhotos, setSelectedPhotos] = useState(new Set());
  const [downloadingZip, setDownloadingZip] = useState(false);

  useEffect(() => {
    fetchGallery();
  }, [qrCode]);

  const fetchGallery = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/api/qrcodes/${qrCode}`
      );
      setGallery(response.data);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to load gallery');
    } finally {
      setLoading(false);
    }
  };

  const togglePhotoSelection = (photoId) => {
    const newSelected = new Set(selectedPhotos);
    if (newSelected.has(photoId)) {
      newSelected.delete(photoId);
    } else {
      newSelected.add(photoId);
    }
    setSelectedPhotos(newSelected);
  };

  const downloadSelected = async () => {
    if (selectedPhotos.size === 0) {
      toast.error('Please select at least one photo');
      return;
    }

    try {
      setDownloadingZip(true);
      // TODO: Implement actual download logic with Stripe payment if required
      toast.success(`Download initiated for ${selectedPhotos.size} photo(s)`);
    } catch (error) {
      toast.error('Download failed');
    } finally {
      setDownloadingZip(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white text-2xl">Loading gallery...</div>
      </div>
    );
  }

  if (!gallery) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-white text-2xl">Gallery not found</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Gallery Header */}
      <div className="card mb-8">
        <h1 className="text-4xl font-bold mb-2">{gallery.event.name}</h1>
        <p className="text-gray-600">
          {new Date(gallery.event.date).toLocaleDateString()} • {gallery.event.location}
        </p>
        <p className="text-gray-500 mt-2">{gallery.photos.length} Photos Available</p>

        {gallery.qrCode.requiresPayment && (
          <div className="mt-4 bg-blue-100 border border-blue-400 text-blue-700 px-4 py-2 rounded">
            💰 Download for ${gallery.qrCode.price} per photo
          </div>
        )}
      </div>

      {/* Photo Gallery */}
      <div className="gallery-grid mb-8">
        {gallery.photos.map((photo) => (
          <div
            key={photo.id}
            className="photo-item relative"
            onClick={() => togglePhotoSelection(photo.id)}
          >
            <img
              src={photo.thumbnailUrl}
              alt={photo.caption}
              className="w-full h-64 object-cover rounded-lg"
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-30 transition-all rounded-lg flex items-center justify-center group">
              <input
                type="checkbox"
                checked={selectedPhotos.has(photo.id)}
                onChange={() => togglePhotoSelection(photo.id)}
                onClick={(e) => e.stopPropagation()}
                className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </div>

            {/* Selection Indicator */}
            {selectedPhotos.has(photo.id) && (
              <div className="absolute top-2 right-2 bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center">
                ✓
              </div>
            )}

            {photo.caption && (
              <p className="mt-2 text-gray-700 text-sm">{photo.caption}</p>
            )}
          </div>
        ))}
      </div>

      {/* Download Section */}
      <div className="card text-center">
        <p className="text-gray-600 mb-4">
          {selectedPhotos.size === 0 ? 'Click to select photos' : `${selectedPhotos.size} photo(s) selected`}
        </p>
        <button
          onClick={downloadSelected}
          disabled={selectedPhotos.size === 0 || downloadingZip}
          className={`btn-primary text-lg disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {downloadingZip ? 'Preparing Download...' : `Download Selected (${selectedPhotos.size})`}
        </button>
      </div>

      {/* Select All / Clear All */}
      <div className="mt-4 flex gap-4 justify-center">
        <button
          onClick={() => {
            const newSelected = new Set(gallery.photos.map(p => p.id));
            setSelectedPhotos(newSelected);
          }}
          className="btn-secondary"
        >
          Select All
        </button>
        <button
          onClick={() => setSelectedPhotos(new Set())}
          className="btn-secondary"
        >
          Clear Selection
        </button>
      </div>
    </div>
  );
}
