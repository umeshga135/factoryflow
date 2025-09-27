
import { getBomForItem } from '@/app/actions/inventory';
import { ItemMasterBomTab } from '@/components/inventory/item-master-bom-tab';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default async function BillOfMaterialsPage() {
    const bomData = await getBomForItem('ele-act-01');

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
                    Hierarchical view of components for item ELE-ACT-01.
                </p>
                </div>
            </div>
            
            {bomData ? (
                <ItemMasterBomTab bom={bomData} />
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>No Data</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Could not find the Bill of Materials for item "ele-act-01".</p>
                    </CardContent>
                </Card>
            )}
        </div>
    );
}
