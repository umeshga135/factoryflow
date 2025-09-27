
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ChartOfAccountsClient } from '@/components/accounting/chart-of-accounts-client';
import { Suspense } from 'react';
import { Loader2 } from 'lucide-react';

export default function ChartOfAccountsPage() {
    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <Button asChild variant="outline" size="icon">
                    <Link href="/accounting/general-ledger">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold">Chart of Accounts</h1>
                    <p className="text-muted-foreground">
                        A list of all financial accounts in the general ledger.
                    </p>
                </div>
            </div>
            <Suspense fallback={<div className="flex justify-center items-center h-64"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
                <ChartOfAccountsClient />
            </Suspense>
        </div>
    )
}