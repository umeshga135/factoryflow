
'use client';

import { useState, useEffect } from 'react';
import { getBomForItem, saveBom, deleteBomComponent } from '@/app/actions/inventory';
import { InteractiveBomTable } from '@/components/inventory/interactive-bom-table';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowLeft, Loader2 } from 'lucide-react';
import Link from 'next/link';
import type { BomItem } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function BillOfMaterialsDetailPage({ params }: { params: { id: string }}) {
    const [bomData, setBomData] = useState<BomItem | null>(null);
    const [loading, setLoading] = useState(true);
    const { toast } = useToast();
    const itemId = params.id;

    const fetchBom = async () => {
        setLoading(true);
        const data = await getBomForItem(itemId);
        setBomData(data);
        setLoading(false);
    };

    useEffect(() => {
        if (itemId) {
            fetchBom();
        }
    }, [itemId]);

    const handleSave = async (updatedBom: BomItem) => {
        try {
            await saveBom(itemId, updatedBom);
            toast({ title: 'BOM Saved', description: 'The Bill of Materials has been updated.' });
            fetchBom(); // Re-fetch to show updated data
        } catch (error) {
            toast({ variant: 'destructive', title: 'Error', description: 'Failed to save BOM.' });
        }
    };
    
    const handleDelete = async (componentId: string) => {
        if (!bomData) return;
        try {
            await deleteBomComponent(itemId, componentId);
            toast({ title: 'Component Deleted', description: 'The BOM component has been removed.' });
            fetchBom(); // Re-fetch to show updated data
        } catch (error) {
            toast({ variant: 'destructive', title: 'Error', description: 'Failed to delete component.' });
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-4">
                <Button asChild variant="outline" size="icon">
                    <Link href="/inventory/bill-of-materials">
                        <ArrowLeft className="h-4 w-4" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-2xl font-bold">Bill of Materials Details</h1>
                     <p className="text-muted-foreground">
                        Manage the hierarchical bill of materials for an item.
                    </p>
                </div>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Item: {itemId.toUpperCase()}</CardTitle>
                    <CardDescription>{bomData?.description || 'Loading...'}</CardDescription>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <Loader2 className="h-8 w-8 animate-spin" />
                        </div>
                    ) : bomData ? (
                        <InteractiveBomTable bom={bomData} onSave={handleSave} onDelete={handleDelete} />
                    ) : (
                        <p>Could not find the Bill of Materials for item "{itemId}". Please run the seed script to populate data.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
