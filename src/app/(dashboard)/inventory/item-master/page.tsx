

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ItemMasterHeader } from '@/components/inventory/item-master-header';
import { ItemMasterMainTab } from '@/components/inventory/item-master-main-tab';
import { ItemMasterBomTab } from '@/components/inventory/item-master-bom-tab';
import { ItemMasterSalesTab } from '@/components/inventory/item-master-sales-tab';
import { ItemMasterActions } from '@/components/inventory/item-master-actions';
import { Card, CardContent } from '@/components/ui/card';
import { firestore } from '@/lib/firebase';
import { doc, getDoc } from 'firebase/firestore';
import type { ItemMaster, BomItem } from '@/lib/types';


async function getItemMasterData(id: string): Promise<{item: ItemMaster, bom: BomItem} | null> {
    try {
        const itemDoc = await getDoc(doc(firestore, 'inventory', id));
        if (!itemDoc.exists()) {
            return null;
        }
        const bomDoc = await getDoc(doc(firestore, 'boms', id));
        if (!bomDoc.exists()) {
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


        return {
            item: itemData,
            bom: bomDoc.data() as BomItem
        };
    } catch (e) {
        console.error("Error fetching item master data:", e);
        return null;
    }
}


export default async function ItemMasterPage() {
    const data = await getItemMasterData('ele-act-01');

    if (!data) {
        return <Card><CardContent>Item data not found.</CardContent></Card>
    }

    const { item, bom } = data;

  return (
    <div className="flex gap-4">
      <div className="flex-1 space-y-4">
        <ItemMasterHeader item={item}/>
        <Tabs defaultValue="main">
          <TabsList className="bg-transparent border-b rounded-none p-0 h-auto">
            <TabsTrigger value="main" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Main</TabsTrigger>
            <TabsTrigger value="general" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">General</TabsTrigger>
            <TabsTrigger value="planning" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Planning</TabsTrigger>
            <TabsTrigger value="additional" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Additional Planning</TabsTrigger>
            <TabsTrigger value="controls" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Controls</TabsTrigger>
            <TabsTrigger value="sales" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Sales</TabsTrigger>
            <TabsTrigger value="bom" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">BOM</TabsTrigger>
            <TabsTrigger value="overview" className="data-[state=active]:border-b-2 data-[state=active]:border-primary rounded-none data-[state=active]:shadow-none">Overview</TabsTrigger>
          </TabsList>
          <TabsContent value="main">
            <ItemMasterMainTab item={item} />
          </TabsContent>
          <TabsContent value="general">
            <Card><CardContent className="p-6">General Information coming soon.</CardContent></Card>
          </TabsContent>
           <TabsContent value="planning">
            <Card><CardContent className="p-6">Planning Information coming soon.</CardContent></Card>
          </TabsContent>
          <TabsContent value="sales">
            <ItemMasterSalesTab item={item} />
          </TabsContent>
          <TabsContent value="bom">
            <ItemMasterBomTab bom={bom} />
          </TabsContent>
        </Tabs>
      </div>
      <div className="w-64">
        <ItemMasterActions />
      </div>
    </div>
  );
}
