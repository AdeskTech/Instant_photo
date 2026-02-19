'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store';
import { useRouter } from 'next/navigation';

export default function Header() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/">
          <div className="text-2xl font-bold text-blue-600 cursor-pointer">
            InstantPic 📸
          </div>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/photographers" className="text-gray-700 hover:text-blue-600">
            Photographers
          </Link>
          
          {user ? (
            <>
              <span className="text-gray-600">
                Welcome, {user.firstName}!
              </span>
              
              {user.userType === 'photographer' && (
                <Link href="/photographer/dashboard" className="text-gray-700 hover:text-blue-600">
                  Dashboard
                </Link>
              )}
              
              <button
                onClick={handleLogout}
                className="btn-primary text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/auth/login">
                <button className="text-gray-700 hover:text-blue-600 font-semibold">
                  Login
                </button>
              </Link>
              <Link href="/auth/register">
                <button className="btn-primary text-sm">
                  Sign Up
                </button>
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
