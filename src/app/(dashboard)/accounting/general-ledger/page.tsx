
'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookMarked, CalendarDays, BookCopy, Repeat, BarChart3, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

const menuItems = [
    { title: 'Journal Entries', icon: BookMarked, description: "Create and manage journal entries.", href: '/accounting/general-ledger/journal-entries' },
    { title: 'Account Activity by Period', icon: CalendarDays, description: "View account activity by period.", href: '#' },
    { title: 'Journal Entries - Vision Plex', icon: BookMarked, description: "Manage Vision Plex journal entries.", href: '#' },
    { title: 'Recurring Journal Entries', icon: Repeat, description: "Set up and manage recurring entries.", href: '#' },
    { title: 'Account Activity by Date', icon: BookCopy, description: "View account activity by a specific date.", href: '#' },
    { title: 'Chart of Accounts', icon: BarChart3, description: "Manage the multi-level chart of accounts.", href: '/accounting/chart-of-accounts' },
];

export default function GeneralLedgerPage() {
  return (
    <div className="space-y-8">
        <div className="flex items-center gap-4">
            <Button asChild variant="outline" size="icon">
            <Link href="/accounting">
                <ArrowLeft className="h-4 w-4" />
            </Link>
            </Button>
            <div>
                <h1 className="text-2xl font-bold">General Ledger</h1>
                <p className="text-muted-foreground">
                Manage your core accounting records and financial data.
                </p>
            </div>
      </div>

       <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuItems.map((item) => (
          <Link href={item.href} key={item.title}>
            <Card className="hover:border-primary transition-colors h-full flex flex-col">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-lg font-semibold">{item.title}</CardTitle>
                <item.icon className="h-6 w-6 text-muted-foreground" />
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
