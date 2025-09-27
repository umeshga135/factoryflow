

import { getAllBoms } from '@/app/actions/inventory';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, ChevronsRight } from 'lucide-react';
import Link from 'next/link';

export default async function BillOfMaterialsListPage() {
    const boms = await getAllBoms();

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <Button asChild variant="outline" size="icon">
                    <Link href="/inventory">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold">Bill of Materials</h1>
                    <p className="text-muted-foreground">
                        Select a Bill of Materials to view its components.
                    </p>
                </div>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Top-Level Assemblies</CardTitle>
                    <CardDescription>This is a list of all main assemblies with a Bill of Materials.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Item ID</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {boms.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={3} className="text-center h-24">No Bill of Materials found. Please run the seed script.</TableCell>
                                </TableRow>
                            ) : (
                                boms.map(bom => (
                                    <TableRow key={bom.id}>
                                        <TableCell className="font-medium">{bom.id.toUpperCase()}</TableCell>
                                        <TableCell>{bom.description}</TableCell>
                                        <TableCell className="text-right">
                                            <Button asChild variant="outline" size="sm">
                                                <Link href={`/inventory/bill-of-materials/${bom.id}`}>
                                                    View Components <ChevronsRight className="ml-2 h-4 w-4" />
                                                </Link>
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
