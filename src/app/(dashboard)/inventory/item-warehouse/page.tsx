

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { ItemWarehouseClient } from '@/components/inventory/item-warehouse-client';
import { firestore } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import type { ItemMaster } from '@/lib/types';


async function getItemMasterData(id: string): Promise<ItemMaster | null> {
    try {
        const itemDoc = await getDoc(doc(firestore, 'inventory', id));
        if (!itemDoc.exists()) {
            return null;
        }

        const itemData = itemDoc.data() as ItemMaster;
        
        // Firestore timestamps need to be converted to Date objects
        if (itemData.pricing?.effectiveDate) {
            itemData.pricing.effectiveDate = (itemData.pricing.effectiveDate as any).toDate();
        }
         if (itemData.pricing?.lastCost.mfgDate) {
            itemData.pricing.lastCost.mfgDate = (itemData.pricing.lastCost.mfgDate as any).toDate();
        }
        if (itemData.itemWarehouse?.cycle.lastCount) {
             itemData.itemWarehouse.cycle.lastCount = (itemData.itemWarehouse.cycle.lastCount as any).toDate();
        }


        return itemData;
    } catch (e) {
        console.error("Error fetching item master data:", e);
        return null;
    }
}


export default async function ItemWarehousePage() {
    const item = await getItemMasterData('ele-act-01');

    if (!item) {
        return (
             <div className="space-y-4">
                 <div className="flex items-center gap-4">
                    <Link href="/inventory/item-master" passHref>
                        <Button variant="outline" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <h1 className="text-xl font-semibold">Item Warehouse</h1>
                </div>
                <Card><CardContent className="p-6">Item data not found.</CardContent></Card>
            </div>
        )
    }

    return <ItemWarehouseClient item={item} />
}
