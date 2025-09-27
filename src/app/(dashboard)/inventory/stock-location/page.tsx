
'use client';

import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { itemMasterData } from '@/lib/inventory-item-master-data';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

const stockLocationSchema = z.any();

const FormFieldRow = ({ label, children, className = '' }: { label: string, children: React.ReactNode, className?: string }) => (
    <div className={`flex items-center gap-2 ${className}`}>
        <Label className="w-40 text-right">{label}</Label>
        {children}
    </div>
);

const LabeledInput = ({ label, value, readOnly = true, className = '', field, type = 'text', step = 'any' }: { label: string, value?: string, readOnly?: boolean, className?: string, field?: any, type?: string, step?: string }) => (
    <div className={`grid grid-cols-[1fr_1fr] items-center gap-2 ${className}`}>
        <Label className="text-sm text-muted-foreground text-right">{label}</Label>
        <Input type={type} step={step} defaultValue={value} readOnly={readOnly} className={`h-8 ${readOnly ? 'bg-muted' : ''}`} {...field} />
    </div>
)

export default function StockLocationPage() {
    const { toast } = useToast();
    const item = itemMasterData;

    const methods = useForm({
        resolver: zodResolver(stockLocationSchema),
        defaultValues: {
            warehouseOnHand: item.itemWarehouse.quantities.onHand.toFixed(2),
            itemOnHand: item.itemMaster.quantities.onHand.toFixed(2),
            lotTracked: item.itemWarehouse.lotTracked,
            snTracked: item.itemWarehouse.snTracked,
            issueBy: item.itemWarehouse.issueBy,
            assignedToBePicked: 'jdoe',
            rank: '1',
            location: 'STOCK',
            locationDescription: '',
            locationType: 'Stock',
            nonNettable: false,
            permanent: true,
            locationOnHand: '0.00',
            unitCost: item.unitCost.toFixed(2),
            totalCost: '0.00',
            materialCost: item.itemWarehouse.costs.materialCost?.toFixed(2) || '0.00',
            laborCost: item.itemWarehouse.costs.laborCost?.toFixed(2) || '0.00',
            fixOvhdCost: item.itemWarehouse.costs.fixOvhdCost?.toFixed(2) || '0.00',
            varOvhdCost: item.itemWarehouse.costs.varOvhdCost?.toFixed(2) || '0.00',
            outsideCost: item.itemWarehouse.costs.outsideCost?.toFixed(2) || '0.00',
        }
    });

    const onSubmit = (data: any) => {
        toast({
            title: "Stock Location Saved",
            description: "The stock location details have been updated."
        });
        console.log(data);
    };

    return (
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)}>
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Link href="/inventory/item-master" passHref>
                                <Button variant="outline" size="icon">
                                    <ArrowLeft className="h-4 w-4" />
                                </Button>
                            </Link>
                            <h1 className="text-xl font-semibold">Stock Location Information</h1>
                        </div>
                        <div className="flex gap-2">
                             <Button type="submit">Save</Button>
                        </div>
                    </div>

                    <div className="border rounded-md p-4 space-y-4">
                        {/* Warehouse and Item Info */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Label className="w-32 text-right">Warehouse:</Label>
                                    <Input readOnly value={item.itemWarehouse.warehouse} className="bg-muted"/>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label className="w-32 text-right">Item:</Label>
                                    <Input readOnly value={item.sku} className="bg-muted"/>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label className="w-32 text-right">Description:</Label>
                                    <Input readOnly value={item.name} className="bg-muted"/>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <FormField control={methods.control} name="warehouseOnHand" render={({field}) => (<LabeledInput label="Warehouse On Hand:" readOnly={false} type="number" step="0.01" field={field} />)} />
                                <div className="grid grid-cols-[1fr_1fr] items-center gap-2">
                                    <Label className="text-sm text-muted-foreground text-right">Item On Hand:</Label>
                                    <div className="flex items-center gap-2">
                                        <FormField control={methods.control} name="itemOnHand" render={({field}) => (<Input type="number" step="0.01" {...field} className="h-8"/>)} />
                                        <Label className="text-sm text-muted-foreground">U/M:</Label>
                                        <Input readOnly value={item.itemMaster.uom} className="h-8 bg-muted w-20"/>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Separator />

                        {/* Location Tracking */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                           <div className="space-y-2">
                                <div className="flex items-center gap-8">
                                    <FormField control={methods.control} name="lotTracked" render={({field}) => (
                                        <FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} id="lot-track"/></FormControl><Label htmlFor="lot-track" className="font-normal">Lot Track</Label></FormItem>
                                    )}/>
                                    <FormField control={methods.control} name="snTracked" render={({field}) => (
                                        <FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} id="sn-track"/></FormControl><Label htmlFor="sn-track" className="font-normal">S/N Track</Label></FormItem>
                                    )}/>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label className="w-32 text-right">Issue By:</Label>
                                    <FormField control={methods.control} name="issueBy" render={({field}) => (
                                        <FormItem className="flex-1">
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="lot">Lot - Lot Number</SelectItem>
                                                    <SelectItem value="jdoe">John Doe</SelectItem>
                                                    <SelectItem value="asmith">Alice Smith</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )}/>
                                </div>
                           </div>
                            <div className="space-y-2">
                                 <div className="flex items-center gap-2">
                                    <Label className="w-48 text-right">Assigned To Be Picked:</Label>
                                    <FormField control={methods.control} name="assignedToBePicked" render={({field}) => (
                                        <FormItem className="flex-1">
                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                <FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="jdoe">John Doe</SelectItem>
                                                    <SelectItem value="asmith">Alice Smith</SelectItem>
                                                    <SelectItem value="admin">Admin</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )}/>
                                </div>
                            </div>
                        </div>
                        
                        <Separator />
                        
                        {/* Location Details and Quantities */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                 <FormField control={methods.control} name="rank" render={({field}) => (<FormFieldRow label="Rank:"><Input type="number" {...field} /></FormFieldRow>)} />
                                 <FormField control={methods.control} name="location" render={({field}) => (<FormFieldRow label="Location:"><Input {...field} /></FormFieldRow>)} />
                                 <FormField control={methods.control} name="locationDescription" render={({field}) => (<FormFieldRow label="Description:"><Input {...field} /></FormFieldRow>)} />
                                 <FormField control={methods.control} name="locationType" render={({field}) => (<FormFieldRow label="Location Type:"><Input {...field} /></FormFieldRow>)} />
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-around">
                                    <FormField control={methods.control} name="nonNettable" render={({field}) => (
                                        <FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} id="non-nettable"/></FormControl><Label htmlFor="non-nettable" className="font-normal">Non-Nettable</Label></FormItem>
                                    )}/>
                                    <FormField control={methods.control} name="permanent" render={({field}) => (
                                        <FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} id="permanent"/></FormControl><Label htmlFor="permanent" className="font-normal">Permanent</Label></FormItem>
                                    )}/>
                                </div>
                                 <FormField control={methods.control} name="locationOnHand" render={({ field }) => (
                                    <LabeledInput label="Location On Hand:" readOnly={false} type="number" step="0.01" field={field} />
                                 )}/>
                            </div>
                        </div>

                        <Separator />
                        
                        {/* Costs Section */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                             <div className="space-y-2">
                                <FormField control={methods.control} name="unitCost" render={({field}) => (<LabeledInput label="Unit Cost:" readOnly={false} type="number" step="0.01" field={field} />)} />
                                <FormField control={methods.control} name="totalCost" render={({field}) => (<LabeledInput label="Total Cost:" readOnly={false} type="number" step="0.01" field={field} />)} />
                             </div>
                            <div className="space-y-2">
                                <FormField control={methods.control} name="materialCost" render={({field}) => (<LabeledInput label="Material Cost:" readOnly={false} type="number" step="0.01" field={field} />)} />
                                <FormField control={methods.control} name="laborCost" render={({field}) => (<LabeledInput label="Labor Cost:" readOnly={false} type="number" step="0.01" field={field} />)} />
                                <FormField control={methods.control} name="fixOvhdCost" render={({field}) => (<LabeledInput label="Fix Ovhd Cost:" readOnly={false} type="number" step="0.01" field={field} />)} />
                                <FormField control={methods.control} name="varOvhdCost" render={({field}) => (<LabeledInput label="Var Ovhd Cost:" readOnly={false} type="number" step="0.01" field={field} />)} />
                                <FormField control={methods.control} name="outsideCost" render={({field}) => (<LabeledInput label="Outside Cost:" readOnly={false} type="number" step="0.01" field={field} />)} />
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </FormProvider>
    );
}
