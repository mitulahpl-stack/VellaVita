"use client";
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Sidebar } from '@/src/components/admin/Sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('admin_token');
    
    if (!token && pathname !== '/admin/login') {
      setIsAuthenticated(false);
      router.push('/admin/login');
    } else if (token && pathname === '/admin/login') {
      setIsAuthenticated(true);
      router.push('/admin');
    } else {
      setIsAuthenticated(!!token || pathname === '/admin/login');
    }
  }, [pathname, router]);

  // Prevent flicker during check
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-warm-white flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-sage"></div>
      </div>
    );
  }

  // If we are on login page, don't show sidebar
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-warm-white flex lg:gap-0">
      <Sidebar />
      <main className="flex-1 ml-64 p-10 min-h-screen overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
