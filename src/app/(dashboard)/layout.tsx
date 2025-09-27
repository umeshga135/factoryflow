'use client';

import React, { useEffect } from 'react';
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

  useEffect(() => {
    const anonyomousAuth = async () => {
      try {
        await signInAnonymously(auth);
      } catch (error) {
        console.error("Anonymous sign-in failed:", error);
        toast({
          variant: 'destructive',
          title: 'Authentication Error',
          description: 'Could not sign in anonymously. Please enable it in your Firebase console.',
        });
      }
    };

    if (typeof window !== 'undefined' && !auth.currentUser) {
        anonyomousAuth();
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
