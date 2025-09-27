
'use client';

import { useState } from 'react';
import { Button }from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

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

             <Card>
                <CardHeader>
                    <CardTitle>Coming Soon</CardTitle>
                    <CardDescription>
                        This feature is under construction. Please check back later.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p>The Chart of Accounts will be available here, powered by a robust backend.</p>
                </CardContent>
            </Card>
        </div>
    )
}
