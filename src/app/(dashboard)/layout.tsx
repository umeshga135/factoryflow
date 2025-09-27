'use client';

import React from 'react';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';
import AppSidebar from '@/components/layout/sidebar';
import Header from '@/components/layout/header';
import { Providers } from '@/components/shared/providers';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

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
