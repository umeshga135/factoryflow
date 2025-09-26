
'use client';

import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DollarSign,
  BookText,
  Landmark,
  Building,
  Briefcase,
  ArrowRightLeft,
  FilePieChart,
  HardDrive,
  Mail,
  Users,
  Search,
  Receipt,
} from 'lucide-react';
import Link from 'next/link';

const menuItems = [
    {
        href: '/accounting/payable',
        icon: <Receipt className="h-8 w-8 text-primary" />,
        title: 'Accounts Payable',
        description: 'Manage supplier invoices and payments.'
    },
    {
        href: '/accounting/allocations',
        icon: <ArrowRightLeft className="h-8 w-8 text-primary" />,
        title: 'Allocations',
        description: 'Allocate costs and revenues.'
    },
    {
        href: '/accounting/receivable',
        icon: <DollarSign className="h-8 w-8 text-primary" />,
        title: 'Accounts Receivable',
        description: 'Manage customer invoices and collections.'
    },
    {
        href: '/accounting/reports',
        icon: <FilePieChart className="h-8 w-8 text-primary" />,
        title: 'Accounting Reports',
        description: 'Generate financial reports and statements.'
    },
    {
        href: '/accounting/ledger',
        icon: <BookText className="h-8 w-8 text-primary" />,
        title: 'General Ledger',
        description: 'The master accounting record.'
    },
    {
        href: '/accounting/xpcn-functions',
        icon: <HardDrive className="h-8 w-8 text-primary" />,
        title: 'xPCN Accounting Functions',
        description: 'Specialized accounting functions.'
    },
    {
        href: '/accounting/financial-statements',
        icon: <Landmark className="h-8 w-8 text-primary" />,
        title: 'Financial Statements',
        description: 'Official reports of financial activities.'
    },
    {
        href: '/accounting/administration',
        icon: <Mail className="h-8 w-8 text-primary" />,
        title: 'Administration',
        description: 'Administrative tools and settings.'
    },
    {
        href: '/accounting/costing-menu',
        icon: <DollarSign className="h-8 w-8 text-primary" />,
        title: 'Costing Menu',
        description: 'Manage product and job costing.'
    },
    {
        href: '/accounting/plex-community',
        icon: <Users className="h-8 w-8 text-primary" />,
        title: 'Plex Community',
        description: 'Connect with the Plex community.'
    },
    {
        href: '/accounting/fixed-asset-management',
        icon: <Building className="h-8 w-8 text-primary" />,
        title: 'Fixed Asset Management',
        description: 'Track and manage company assets.'
    },
    {
        href: '/accounting/settlement-process',
        icon: <Search className="h-8 w-8 text-primary" />,
        title: 'Settlement Process',
        description: 'Metals, Alloys, Hides'
    },
    {
        href: '/accounting/accounting-jobs-menu',
        icon: <Briefcase className="h-8 w-8 text-primary" />,
        title: 'Accounting Jobs Menu',
        description: 'Project Accounting'
    },

];

export default function AccountingPage() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Accounting</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {menuItems.map((item) => (
            <Link href={item.href} key={item.title}>
                 <Card className="hover:bg-muted/50 transition-colors h-full">
                    <CardHeader className="flex flex-row items-center gap-4">
                        {item.icon}
                        <div>
                            <CardTitle>{item.title}</CardTitle>
                            <CardDescription>{item.description}</CardDescription>
                        </div>
                    </CardHeader>
                </Card>
            </Link>
        ))}
      </div>
    </div>
  );
}
