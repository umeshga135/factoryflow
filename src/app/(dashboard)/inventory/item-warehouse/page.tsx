

'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CalendarIcon, ArrowLeft } from 'lucide-react';
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart";
import Link from 'next/link';
import { itemMasterData } from "@/lib/inventory-item-master-data";
import { format } from "date-fns";

const FormRow = ({ label, children, className = '' }: { label: string, children: React.ReactNode, className?: string }) => (
    <div className={`grid grid-cols-[1fr_1fr] items-center gap-2 ${className}`}>
        <Label className="text-right text-sm">{label}</Label>
        {children}
    </div>
);

const Chart1 = () => {
    const chartData = [{ name: 'Stock', 'Warehouse On Hand': 0, 'Safety Stock': 0 }];
    const chartConfig = {
        'Warehouse On Hand': { label: 'Warehouse On Hand', color: 'hsl(var(--chart-2))' },
        'Safety Stock': { label: 'Safety Stock', color: 'hsl(var(--chart-4))' },
    };
    return (
         <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart data={chartData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis domain={[0, 0.15]}/>
                <Tooltip content={<ChartTooltipContent hideLabel />} />
                <Legend />
                <Bar dataKey="Warehouse On Hand" fill="var(--color-Warehouse On Hand)" radius={4} />
                <Bar dataKey="Safety Stock" fill="var(--color-Safety Stock)" radius={4} />
            </BarChart>
        </ChartContainer>
    )
}

const Chart2 = () => {
    const chartData = [{ name: 'Data', 'Purchased YTD': 0, 'Sold YTD': 0, 'Transferred In YTD': 0, 'Transferred Out YTD': 0 }];
    const chartConfig = {
        'Purchased YTD': { label: 'Purchased YTD', color: 'hsl(var(--chart-1))' },
        'Sold YTD': { label: 'Sold YTD', color: 'hsl(var(--chart-2))' },
        'Transferred In YTD': { label: 'Transferred In YTD', color: 'hsl(var(--chart-3))' },
        'Transferred Out YTD': { label: 'Transferred Out YTD', color: 'hsl(var(--chart-4))' },
    };
    return (
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart data={chartData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis dataKey="name" tickLine={false} tickMargin={10} axisLine={false} />
                <YAxis domain={[0, 0.15]} />
                <Tooltip content={<ChartTooltipContent hideLabel />} />
                <Legend />
                <Bar dataKey="Purchased YTD" fill="var(--color-Purchased YTD)" radius={4} />
                <Bar dataKey="Sold YTD" fill="var(--color-Sold YTD)" radius={4} />
                <Bar dataKey="Transferred In YTD" fill="var(--color-Transferred In YTD)" radius={4} />
                <Bar dataKey="Transferred Out YTD" fill="var(--color-Transferred Out YTD)" radius={4} />
            </BarChart>
        </ChartContainer>
    )
}


export default function ItemWarehousePage() {
    const item = itemMasterData;
    const warehouseData = item.itemWarehouse;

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
            <Card>
                <CardContent className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                             <div className="grid grid-cols-[1fr_2fr] items-center gap-2">
                                <Label htmlFor="item-id">Item:</Label>
                                <Input id="item-id" value={item.sku} readOnly className="bg-muted" />
                            </div>
                             <div className="grid grid-cols-[1fr_2fr] items-center gap-2">
                                <Label htmlFor="item-desc">Description:</Label>
                                <Input id="item-desc" value={item.name} readOnly />
                            </div>
                        </div>
                        <div className="space-y-2">
                             <div className="grid grid-cols-[1fr_2fr] items-center gap-2">
                                <Label htmlFor="on-hand">Item On Hand:</Label>
                                <Input id="on-hand" value={item.itemMaster.quantities.onHand.toFixed(3)} readOnly className="bg-muted" />
                            </div>
                             <div className="grid grid-cols-[1fr_2fr] items-center gap-2">
                                <Label htmlFor="um">U/M:</Label>
                                <Input id="um" value={item.itemMaster.uom} readOnly className="bg-muted" />
                            </div>
                        </div>
                        <div className="flex justify-end items-start">
                             <Button>Service Replenishment</Button>
                        </div>
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                         <div className="space-y-2">
                             <div className="grid grid-cols-[1fr_2fr] items-center gap-2">
                                <Label htmlFor="warehouse">Warehouse:</Label>
                                <Input id="warehouse" value={warehouseData.warehouse} readOnly className="bg-muted" />
                            </div>
                            <div className="grid grid-cols-[1fr_2fr] items-center gap-2">
                                <Label htmlFor='name'>Name:</Label>
                                <Input id="name" value={warehouseData.warehouseName} readOnly className="bg-muted"/>
                            </div>
                            <div className="grid grid-cols-[1fr_2fr] items-center gap-2">
                                <Label htmlFor="safety-stock">Safety Stock:</Label>
                                <Input id="safety-stock" value={warehouseData.safetyStock.toFixed(3)} className="bg-orange-200" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <p className="text-sm text-blue-600">Replenishment Orders</p>
                            <div className="grid grid-cols-[1fr_2fr] items-center gap-2">
                                <Label htmlFor="po">PO:</Label>
                                <Select><SelectTrigger><SelectValue/></SelectTrigger></Select>
                            </div>
                             <div className="grid grid-cols-[1fr_2fr] items-center gap-2">
                                <Label htmlFor="schedule-id">Schedule ID:</Label>
                                <Select><SelectTrigger><SelectValue/></SelectTrigger></Select>
                            </div>
                             <div className="grid grid-cols-[1fr_2fr] items-center gap-2">
                                <Label htmlFor="transfer">Transfer:</Label>
                                <Select><SelectTrigger><SelectValue/></SelectTrigger></Select>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            <Tabs defaultValue="general">
                <TabsList>
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="consignement">Consignement</TabsTrigger>
                    <TabsTrigger value="containers">Containers</TabsTrigger>
                    <TabsTrigger value="planning">Planning</TabsTrigger>
                    <TabsTrigger value="pm-user-defined">PM User Defined</TabsTrigger>
                </TabsList>
                <TabsContent value="general">
                    <Card>
                        <CardContent className="p-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="space-y-1">
                                <FormRow label="Warehouse On Hand"><Input readOnly value={warehouseData.quantities.onHand.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="On Order"><Input readOnly value={warehouseData.quantities.onOrder.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="Alloc Order"><Input readOnly value={warehouseData.quantities.allocOrder.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="Reserved"><Input readOnly value={warehouseData.quantities.reserved.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="On Transfer"><Input readOnly value={warehouseData.quantities.onTransfer.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="Alloc Transfers"><Input readOnly value={warehouseData.quantities.allocTransfers.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="Qty WIP"><Input readOnly value={warehouseData.quantities.qtyWip.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="Non-Nettable Stock"><Input readOnly value={warehouseData.quantities.nonNettable.toFixed(3)} className="bg-muted"/></FormRow>
                            </div>
                             <div className="space-y-1">
                                <FormRow label="Unit Cost"><Input readOnly value={warehouseData.costs.unitCost.toFixed(5)} className="bg-muted"/></FormRow>
                                <FormRow label="Current Unit Cost"><Input readOnly value={warehouseData.costs.currentUnitCost.toFixed(5)} className="bg-muted"/></FormRow>
                                <FormRow label="Purchased YTD"><Input readOnly value={warehouseData.stats.purchasedYtd.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="Sold YTD"><Input readOnly value={warehouseData.stats.soldYtd.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="Transferred In YTD"><Input readOnly value={warehouseData.stats.transferredInYtd.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="Transferred Out YTD"><Input readOnly value={warehouseData.stats.transferredOutYtd.toFixed(3)} className="bg-muted"/></FormRow>
                                <FormRow label="Sales PTD"><Input readOnly value={warehouseData.stats.salesPtd.toFixed(2)} className="bg-muted"/></FormRow>
                                <FormRow label="Sales YTD"><Input readOnly value={warehouseData.stats.salesYtd.toFixed(2)} className="bg-muted"/></FormRow>
                            </div>
                            <div>
                                <h4 className="font-semibold text-primary border-b mb-2">Cycle Type</h4>
                                <div className="grid grid-cols-2 gap-2">
                                    <div className="flex items-center space-x-2"><Checkbox id="day-freq" checked={warehouseData.cycle.types.includes('Day Frequency')}/><Label htmlFor="day-freq">Day Frequency</Label></div>
                                    <div className="flex items-center space-x-2"><Checkbox id="receipt" checked={warehouseData.cycle.types.includes('Receipt')}/><Label htmlFor="receipt">Receipt</Label></div>
                                    <div className="flex items-center space-x-2"><Checkbox id="zero-quant" checked={warehouseData.cycle.types.includes('Zero Quantity')}/><Label htmlFor="zero-quant">Zero Quantity</Label></div>
                                    <div className="flex items-center space-x-2"><Checkbox id="issue" checked={warehouseData.cycle.types.includes('Issue')}/><Label htmlFor="issue">Issue</Label></div>
                                </div>
                                <div className="grid grid-cols-[1fr_2fr] items-center gap-2 mt-4">
                                    <Label>Last Count:</Label>
                                    <div className="relative">
                                        <Input value={format(warehouseData.cycle.lastCount, 'P')} />
                                        <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                                    </div>
                                    <Label>Cycle Freq:</Label>
                                    <div className="relative">
                                        <Input value={warehouseData.cycle.frequency} />
                                        <div className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 bg-gray-400"></div>
                                    </div>
                                </div>
                                <div className="mt-4 space-y-2">
                                     <div className="flex items-center space-x-2"><Checkbox id="cycle-triggered" checked={warehouseData.cycle.isTriggered}/><Label htmlFor="cycle-triggered">Cycle Triggered</Label></div>
                                     <div className="flex items-center space-x-2"><Checkbox id="count-in-process" checked={warehouseData.cycle.inProcess}/><Label htmlFor="count-in-process">Count in Process</Label></div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
             <div className="grid md:grid-cols-2 gap-8 mt-4">
                <Card><CardContent className="p-2"><Chart1/></CardContent></Card>
                <Card><CardContent className="p-2"><Chart2/></CardContent></Card>
             </div>
        </div>
    );
}
