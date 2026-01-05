'use client';

import { useAuth } from '@/context/AuthContext';
import { usePathname } from 'next/navigation';
import { SideNav } from './SideNav';
import { BottomNav } from './BottomNav';

export function AppContent({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  const isAuthPage = pathname === '/login';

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

  // Se a autenticação ainda está sendo verificada (undefined), 
  // ou se o usuário não está autenticado (false) e não está na página de login,
  // mostramos uma mensagem de carregamento. O redirecionamento será tratado pelo AppRootPage.
  return (
     <div className="flex h-screen items-center justify-center">
      <p>Carregando...</p>
    </div>
  )
}
