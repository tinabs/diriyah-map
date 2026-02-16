'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import Sidebar from '@/components/layout/Sidebar';
import { useIsDesktop } from '@/hooks/useMediaQuery';
import { useMapStore } from '@/store/useMapStore';

const DiriyahMap = dynamic(() => import('@/components/map/DiriyahMap'), {
  ssr: false,
  loading: () => <LoadingScreen />,
});

function LoadingScreen() {
  return (
    <div className="w-full h-screen flex flex-col items-center justify-center bg-[var(--diriyah-white)]">
      <div className="w-16 h-16 rounded-2xl loading-shimmer mb-4" />
      <h1 className="font-heading text-2xl font-bold text-[var(--diriyah-midnight)]">Diriyah</h1>
      <p className="text-sm text-[var(--diriyah-muted)] mt-1">Loading interactive map...</p>
    </div>
  );
}

export default function Home() {
  const isDesktop = useIsDesktop();
  const isSidebarOpen = useMapStore((s) => s.isSidebarOpen);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <LoadingScreen />;
  }

  const sidebarWidth = isDesktop && isSidebarOpen ? 360 : 0;

  return (
    <main className="w-full h-screen relative overflow-hidden">
      {/* Left sidebar with filters + cards */}
      {isDesktop && <Sidebar />}

      {/* Map + detail panel */}
      <div
        className="h-full transition-all duration-300 relative"
        style={{ marginLeft: sidebarWidth }}
      >
        <DiriyahMap />
      </div>
    </main>
  );
}
