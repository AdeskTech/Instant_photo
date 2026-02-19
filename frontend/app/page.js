'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store';
import { useEffect } from 'react';

export default function Home() {
  const { user } = useAuthStore();

  return (
    <div className="container mx-auto px-4 py-20">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold text-white mb-6">
          InstantPic 📸
        </h1>
        <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
          The easiest way to share and download event photos instantly using QR codes
        </p>
        
        <div className="flex gap-4 justify-center mb-12">
          {user ? (
            <>
              {user.userType === 'photographer' ? (
                <>
                  <Link href="/photographer/dashboard">
                    <button className="btn-primary text-lg">
                      Go to Dashboard
                    </button>
                  </Link>
                  <Link href="/photographer/events">
                    <button className="btn-secondary text-lg">
                      Manage Events
                    </button>
                  </Link>
                </>
              ) : (
                <Link href="/scan">
                  <button className="btn-primary text-lg">
                    Scan QR Code
                  </button>
                </Link>
              )}
            </>
          ) : (
            <>
              <Link href="/auth/register?type=customer">
                <button className="btn-primary text-lg">
                  Download Photos
                </button>
              </Link>
              <Link href="/auth/register?type=photographer">
                <button className="btn-secondary text-lg">
                  Become a Photographer
                </button>
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <div className="card text-center">
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="text-xl font-bold mb-3">Easy QR Codes</h3>
          <p className="text-gray-600">
            Generate unique QR codes for each event and share them instantly
          </p>
        </div>

        <div className="card text-center">
          <div className="text-4xl mb-4">⚡</div>
          <h3 className="text-xl font-bold mb-3">Instant Access</h3>
          <p className="text-gray-600">
            Customers scan the code to instantly access and download event photos
          </p>
        </div>

        <div className="card text-center">
          <div className="text-4xl mb-4">💰</div>
          <h3 className="text-xl font-bold mb-3">Monetize</h3>
          <p className="text-gray-600">
            Charge for downloads and showcase your portfolio to potential clients
          </p>
        </div>
      </div>

      {/* CTA Section */}
      <div className="card bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center py-12">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-lg mb-8">
          Join photographers around the world using InstantPic
        </p>
        <Link href="/auth/register?type=photographer">
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
            Create an Account
          </button>
        </Link>
      </div>

      {/* Stats Section */}
      <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
        <div>
          <div className="text-4xl font-bold text-white">1000+</div>
          <p className="text-gray-200">photographers using InstantPic</p>
        </div>
        <div>
          <div className="text-4xl font-bold text-white">50K+</div>
          <p className="text-gray-200">photos downloaded daily</p>
        </div>
        <div>
          <div className="text-4xl font-bold text-white">$100K+</div>
          <p className="text-gray-200">earned by photographers</p>
        </div>
      </div>
    </div>
  );
}
