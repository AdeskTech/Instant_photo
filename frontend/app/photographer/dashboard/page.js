'use client';

import { useEffect, useState } from 'react';
import { useAuthStore, useEventStore, useQRCodeStore } from '@/store';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Dashboard() {
  const router = useRouter();
  const { user } = useAuthStore();
  const { events, fetchEvents } = useEventStore();
  const { qrCodes, fetchQRCodes } = useQRCodeStore();

  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    if (!user || user.userType !== 'photographer') {
      router.push('/auth/login');
      return;
    }
    
    fetchEvents();
    fetchQRCodes();
  }, [user, router]);

  if (!user) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold text-white mb-2">Welcome, {user.firstName}!</h1>
        <p className="text-gray-200">Manage your events and generate QR codes</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-4 mb-12">
        <div className="card">
          <div className="text-2xl font-bold text-blue-600">{events.length}</div>
          <p className="text-gray-600">Events Created</p>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-purple-600">{qrCodes.length}</div>
          <p className="text-gray-600">QR Codes Generated</p>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-green-600">0</div>
          <p className="text-gray-600">Total Downloads</p>
        </div>
        <div className="card">
          <div className="text-2xl font-bold text-pink-600">$0</div>
          <p className="text-gray-600">Earnings</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid md:grid-cols-3 gap-8">
        {/* Events Section */}
        <div className="md:col-span-2">
          <div className="card mb-6 flex justify-between items-center">
            <h2 className="text-2xl font-bold">Your Events</h2>
            <Link href="/photographer/create-event">
              <button className="btn-primary">
                Create Event
              </button>
            </Link>
          </div>

          {events.length === 0 ? (
            <div className="card text-center py-12">
              <p className="text-gray-500 mb-4">No events yet</p>
              <Link href="/photographer/create-event">
                <button className="btn-primary">
                  Create Your First Event
                </button>
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {events.map((event) => (
                <div
                  key={event._id}
                  className="card cursor-pointer hover:shadow-xl transition-shadow"
                  onClick={() => setSelectedEvent(event._id)}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-bold">{event.name}</h3>
                      <p className="text-gray-600 text-sm">
                        {new Date(event.eventDate).toLocaleDateString()}
                      </p>
                      <p className="text-gray-500 text-sm mt-2">{event.eventLocation}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-blue-600">{event.uploadedPhotos}</div>
                      <p className="text-gray-600 text-sm">Photos</p>
                    </div>
                  </div>
                  <div className="mt-4 flex gap-2">
                    <Link href={`/photographer/events/${event._id}`}>
                      <button className="btn-primary text-sm">
                        Manage
                      </button>
                    </Link>
                    <Link href={`/photographer/qr-code/${event._id}`}>
                      <button className="btn-secondary text-sm">
                        Generate QR
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div>
          <div className="card mb-6">
            <h3 className="text-lg font-bold mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link href="/photographer/create-event" className="block">
                <button className="w-full btn-primary">
                  + Create Event
                </button>
              </Link>
              <Link href="/photographer/events" className="block">
                <button className="w-full btn-secondary">
                  View All Events
                </button>
              </Link>
              <Link href={`/photographers/${user._id}`} className="block">
                <button className="w-full btn-secondary">
                  View Profile
                </button>
              </Link>
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-bold mb-4">Recent QR Codes</h3>
            {qrCodes.length === 0 ? (
              <p className="text-gray-500 text-sm">No QR codes yet</p>
            ) : (
              <ul className="space-y-2">
                {qrCodes.slice(0, 5).map((qr) => (
                  <li key={qr._id} className="text-sm border-b pb-2">
                    <p className="font-semibold">{qr.displayName}</p>
                    <p className="text-gray-600">Scans: {qr.totalScans}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
