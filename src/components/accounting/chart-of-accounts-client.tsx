
'use client';

import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontal, PlusCircle, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AddAccountDialog } from './add-account-dialog';
import { useListActiveAccounts } from '@dataconnect/generated/react';

export function ChartOfAccountsClient() {
  const [isAddAccountOpen, setIsAddAccountOpen] = useState(false);
  const { data: accountsData, isLoading, isError } = useListActiveAccounts();

  const handleSaveAccount = (newAccount: any) => {
    // This would typically involve a mutation call and re-fetching the data.
    // For now, we just close the dialog.
    setIsAddAccountOpen(false);
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (isError) {
      return (
          <Card className="bg-destructive/10 border-destructive">
              <CardHeader>
                <CardTitle>Error Fetching Accounts</CardTitle>
                <CardDescription>Could not connect to the database. Please ensure the emulator is running and you are properly authenticated.</CardDescription>
              </CardHeader>
          </Card>
      )
  }

  const accounts = accountsData?.accounts || [];

  return (
    <>
      <AddAccountDialog isOpen={isAddAccountOpen} setIsOpen={setIsAddAccountOpen} onSave={handleSaveAccount} />
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
                <CardTitle>Accounts</CardTitle>
                <CardDescription>A list of all financial accounts in the general ledger.</CardDescription>
            </div>
            <Button onClick={() => setIsAddAccountOpen(true)}>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Account
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Account Number</TableHead>
                <TableHead>Account Name</TableHead>
                <TableHead>Account Type</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accounts.map((account) => (
                <TableRow key={account.id}>
                  <TableCell>{account.accountNumber}</TableCell>
                  <TableCell>{account.accountName}</TableCell>
                  <TableCell>{account.accountType}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </>
  );
}
