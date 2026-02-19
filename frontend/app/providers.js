'use client';

import { useEffect } from 'react';
import { useAuthStore } from '@/store';
import { Toaster } from 'react-hot-toast';

export function Providers({ children }) {
  useEffect(() => {
    useAuthStore.getState().init();
  }, []);

  return (
    <>
      <Toaster position="top-right" />
      {children}
    </>
  );
}
