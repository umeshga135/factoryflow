'use client';

import React, { useEffect, useRef } from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import { auth } from '@/lib/firebase';
import { signInAnonymously } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { Providers } from '@/components/shared/providers';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { toast } = useToast();
  const authAttempted = useRef(false);

  useEffect(() => {
    const anonymousAuth = async () => {
      if (auth.currentUser || authAttempted.current) {
        return;
      }
      authAttempted.current = true;

      try {
        await signInAnonymously(auth);
      } catch (error: any) {
        if (error.code === 'auth/configuration-not-found') {
            console.warn("Anonymous sign-in is not enabled in the Firebase console. Some features may not work as expected.");
            toast({
              variant: 'destructive',
              title: 'Firebase Auth Not Configured',
              description: 'Please enable Anonymous sign-in in your Firebase project to use all features.',
            });
        } else {
            console.error("Anonymous sign-in failed:", error);
            toast({
                variant: 'destructive',
                title: 'Authentication Error',
                description: 'Could not sign in anonymously.',
            });
        }
      }
    };

    if (typeof window !== 'undefined') {
        anonymousAuth();
    }
  }, [toast]);

  return (
    <Providers>
      <SidebarProvider>
        <div className="flex min-h-screen">
          <AppSidebar />
          <SidebarInset className="flex flex-1 flex-col">
            <Header />
            <main className="flex-1 p-4 md:p-6 lg:p-8 relative">{children}</main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </Providers>
  );
}
