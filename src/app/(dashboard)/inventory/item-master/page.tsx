

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ItemMasterHeader } from '@/components/inventory/item-master-header';
import { ItemMasterMainTab } from '@/components/inventory/item-master-main-tab';
import { ItemMasterBomTab } from '@/components/inventory/item-master-bom-tab';
import { ItemMasterSalesTab } from '@/components/inventory/item-master-sales-tab';
import { ItemMasterActions } from '@/components/inventory/item-master-actions';
import { Card, CardContent } from '@/components/ui/card';

export default function ItemMasterPage() {
  return (
    <div className="flex gap-4">
      <div className="flex-1 space-y-4">
        <ItemMasterHeader />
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
            <ItemMasterMainTab />
          </TabsContent>
          <TabsContent value="general">
            <Card><CardContent className="p-6">General Information coming soon.</CardContent></Card>
          </TabsContent>
           <TabsContent value="planning">
            <Card><CardContent className="p-6">Planning Information coming soon.</CardContent></Card>
          </TabsContent>
          <TabsContent value="sales">
            <ItemMasterSalesTab />
          </TabsContent>
          <TabsContent value="bom">
            <ItemMasterBomTab />
          </TabsContent>
        </Tabs>
      </div>
      <div className="w-64">
        <ItemMasterActions />
      </div>
    </div>
  );
}
