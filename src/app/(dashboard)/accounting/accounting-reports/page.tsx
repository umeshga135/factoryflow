
'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

const AccountingReportIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    width="64"
    height="64"
  >
    <path
      fill="#e0e0e0"
      d="M10 2h30l12 12v48H10z"
    />
    <path
      fill="#c0c0c0"
      d="M40 2v12h12z"
    />
    <path
      fill="none"
      stroke="#a0a0a0"
      strokeWidth="2"
      strokeMiterlimit="10"
      d="M18 22h24m-24 6h24m-24 6h12"
    />
    <g transform="translate(30, 45) scale(0.6)">
        <path fill="#7e57c2" d="M37.7,21.3l-5.6-5.6c-0.6-0.6-1.5-0.6-2.1,0L24,21.6c-0.6,0.6-0.6,1.5,0,2.1l5.6,5.6c0.6,0.6,1.5,0.6,2.1,0l5.9-5.9C38.3,22.8,38.3,21.9,37.7,21.3z"/>
        <path fill="#5e35b1" d="M31.2,15L24,22.2c-0.6,0.6-0.6,1.5,0,2.1l5.6,5.6c0.6,0.6,1.5,0.6,2.1,0l7.1-7.1l-7.5-7.5C31.1,15,31,15,31.2,15z"/>
        <path fill="#7e57c2" d="M30,32c-3.3,0-6-2.7-6-6s2.7-6,6-6s6,2.7,6,6S33.3,32,30,32z"/>
        <path fill="#5e35b1" d="M30,21c-2.8,0-5,2.2-5,5s2.2,5,5,5s5-2.2,5-5S32.8,21,30,21z"/>
        <path fill="#b39ddb" d="M30,29c-1.7,0-3-1.3-3-3s1.3-3,3-3s3,1.3,3,3S31.7,29,30,29z"/>
    </g>
  </svg>
);

const FinancialStatementsIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg 
    {...props}
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 64 64"
    width="64"
    height="64"
    >
        <path fill="#e0e0e0" d="M12 8h38v50H12z" />
        <path fill="#f0f0f0" d="M8 5h38v50H8z" />
        <path fill="#ffffff" d="M4 2h38v50H4z" />
        <path fill="none" stroke="#a0a0a0" strokeWidth="2" strokeMiterlimit="10" d="M10 12h24M10 18h24M10 24h12M10 32h24M10 38h24M10 44h12" />
    </svg>
);

const menuItems = [
  {
    title: 'Accounting Reports',
    description: '',
    icon: AccountingReportIcon,
    href: '#',
  },
  {
    title: 'Financial Statements Multi-level V2',
    description: '',
    icon: FinancialStatementsIcon,
    href: '#',
  },
  {
    title: 'Financial Statements',
    description: 'Multi-Level Financial Statements',
    icon: AccountingReportIcon,
    href: '#',
  },
];

export default function AccountingReportsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/accounting">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold">Accounting Reports</h1>
          <p className="text-muted-foreground">
            Select a report to view.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {menuItems.map((item) => (
          <Link href={item.href} key={item.title}>
            <Card className="hover:border-primary transition-colors h-full">
              <CardContent className="flex items-center gap-4 p-4">
                <item.icon className="h-16 w-16 text-muted-foreground" />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-blue-800 underline">{item.title}</h2>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
