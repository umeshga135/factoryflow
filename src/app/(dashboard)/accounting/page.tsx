
'use client';

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
    BookText,
    DollarSign,
    Landmark,
    Receipt,
    FileText,
    TrendingUp,
    Users,
    Building,
    FilePieChart,
    Banknote,
    ArrowRight
} from 'lucide-react';
import Link from 'next/link';

const menuItems = [
    { title: 'General Ledger', icon: BookText, description: "Core accounting records", href: '#' },
    { title: 'Accounts Payable', icon: DollarSign, description: "Manage supplier invoices", href: '/accounting/payable' },
    { title: 'Accounts Receivable', icon: Landmark, description: "Manage customer invoices", href: '/accounting/receivable' },
    { title: 'Cash Management', icon: Banknote, description: "Manage bank accounts", href: '#' },
    { title: 'Financial Reports', icon: FilePieChart, description: "Generate financial statements", href: '#' },
    { title: 'Budgets', icon: TrendingUp, description: "Track budgets and spending", href: '#' },
];

export default function AccountingPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Accounting</h1>
        <p className="text-muted-foreground">
          Manage all financial aspects of your business.
        </p>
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
