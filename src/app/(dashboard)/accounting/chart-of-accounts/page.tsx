
'use client';

import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ChartOfAccountsClient } from '@/components/accounting/chart-of-accounts-client';


export default function ChartOfAccountsPage() {
    const [queryClient] = useState(() => new QueryClient());
    
    return (
        <QueryClientProvider client={queryClient}>
            <ChartOfAccountsClient />
        </QueryClientProvider>
    )
}
