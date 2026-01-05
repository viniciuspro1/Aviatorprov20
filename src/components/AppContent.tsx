'use client';

import { useAuth } from '@/context/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { SideNav } from './SideNav';
import { BottomNav } from './BottomNav';
import { useEffect } from 'react';

export function AppContent({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isAuthPage = pathname === '/login';

  useEffect(() => {
    if (isAuthenticated === undefined) {
      return; 
    }

    if (!isAuthenticated && !isAuthPage) {
      router.replace('/login');
    }
  }, [isAuthenticated, isAuthPage, router]);


  if (isAuthPage) {
    return <>{children}</>;
  }

  if (isAuthenticated) {
     return (
      <div className="relative flex min-h-screen w-full">
        <SideNav />
        <main className="flex-1 pb-20 md:pb-0 md:pl-64">{children}</main>
        <BottomNav />
      </div>
    );
  }

  return (
     <div className="flex h-screen items-center justify-center">
      <p>Carregando...</p>
    </div>
  )
}
