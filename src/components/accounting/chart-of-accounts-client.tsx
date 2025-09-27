
'use client';

import { useState } from 'react';
import { useListActiveAccounts } from '@dataconnect/generated/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2, PlusCircle, ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { AddAccountDialog } from './add-account-dialog';
import Link from 'next/link';
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';
import { app } from '@/lib/firebase';

const dataConnect = getDataConnect(connectorConfig, { app });
if (process.env.NODE_ENV === 'development') {
    connectDataConnectEmulator(dataConnect, 'localhost', 9399, { service: 'fbdataconnect' });
}

export function ChartOfAccountsClient() {
    const [isAddAccountOpen, setIsAddAccountOpen] = useState(false);
    const { data: accountsData, isLoading, error } = useListActiveAccounts(dataConnect);

    return (
        <div className="space-y-4">
            <AddAccountDialog isOpen={isAddAccountOpen} setIsOpen={setIsAddAccountOpen} />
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
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle>Accounts</CardTitle>
                        <CardDescription>Manage all financial accounts.</CardDescription>
                    </div>
                     <Button onClick={() => setIsAddAccountOpen(true)}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Account
                    </Button>
                </CardHeader>
                <CardContent>
                    {isLoading && (
                        <div className="flex items-center justify-center h-48">
                            <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        </div>
                    )}
                    {error && (
                         <div className="text-destructive">
                            <p>Error loading accounts: {error.message}</p>
                            <p className="text-sm text-muted-foreground">Please ensure the Data Connect emulator is running. You can start it with `firebase emulators:start`.</p>
                         </div>
                    )}
                    {accountsData && (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Account Number</TableHead>
                                    <TableHead>Account Name</TableHead>
                                    <TableHead>Account Type</TableHead>
                                    <TableHead>Created At</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {accountsData.accounts.map((account) => (
                                <TableRow key={account.id}>
                                    <TableCell className="font-medium">{account.accountNumber}</TableCell>
                                    <TableCell>{account.accountName}</TableCell>
                                    <TableCell>{account.accountType}</TableCell>
                                    <TableCell>{format(new Date(account.createdAt), 'PPP')}</TableCell>
                                </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
