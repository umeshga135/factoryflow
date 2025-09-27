
'use client';

import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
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

const LabeledInput = ({ label, value, readOnly = true, className = '', field }: { label: string, value?: string, readOnly?: boolean, className?: string, field?: any }) => (
    <div className={`flex items-center gap-2 ${className}`}>
        <Label className="text-sm text-muted-foreground">{label}</Label>
        <Input value={value} readOnly={readOnly} className={`h-8 ${readOnly ? 'bg-muted' : ''}`} {...field} />
    </div>
)

export default function StockLocationPage() {
    const { toast } = useToast();
    const item = itemMasterData;

    const methods = useForm({
        resolver: zodResolver(stockLocationSchema),
        defaultValues: {
            ...item.itemWarehouse,
            costType: item.itemMaster.costType.toLowerCase(),
            costMethod: item.itemMaster.costMethod.toLowerCase(),
            unitCost: item.unitCost,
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
                             <Button type="button">Items</Button>
                             <Button type="submit">Save</Button>
                        </div>
                    </div>

                    <div className="border rounded-md p-4 space-y-4">
                        {/* Warehouse and Item Info */}
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Label className="w-24">Warehouse:</Label>
                                    <Input readOnly value="MAIN" className="bg-muted w-24"/>
                                    <Input readOnly value="Ossid LLC" className="bg-muted flex-1"/>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label className="w-24">Item:</Label>
                                    <Input readOnly value={item.sku} className="bg-muted"/>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label className="w-24">Description:</Label>
                                    <Input readOnly value={item.name} className="bg-muted"/>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <LabeledInput label="Warehouse On Hand:" value="0.000" />
                                <div className="flex items-center gap-2">
                                    <Label className="text-sm text-muted-foreground">Item On Hand:</Label>
                                    <Input readOnly value="0.000" className="h-8 bg-muted"/>
                                    <Label className="text-sm text-muted-foreground">U/M:</Label>
                                    <Input readOnly value={item.itemMaster.uom} className="h-8 bg-muted w-20"/>
                                </div>
                            </div>
                        </div>

                        <Separator />

                        {/* Location Tracking */}
                        <div className="grid grid-cols-2 gap-8">
                            <div className="flex items-center gap-8">
                                <div className="flex items-center space-x-2"><Checkbox id="lot-track"/><Label htmlFor="lot-track" className="font-normal">Lot Track</Label></div>
                                <div className="flex items-center space-x-2"><Checkbox id="sn-track"/><Label htmlFor="sn-track" className="font-normal">S/N Track</Label></div>
                                <div className="flex items-center gap-2">
                                    <Label>Issue By:</Label>
                                    <Select defaultValue="lot">
                                        <SelectTrigger className="w-[180px]"><SelectValue/></SelectTrigger>
                                        <SelectContent><SelectItem value="lot">Lot - Lot Number</SelectItem></SelectContent>
                                    </Select>
                                </div>
                            </div>
                             <FormField
                                name="quantities.reserved"
                                control={methods.control}
                                render={({ field }) => (
                                    <LabeledInput label="Assigned To Be Picked:" readOnly={false} field={field} />
                                )}
                            />
                        </div>
                        
                        <Separator />
                        
                        {/* Location Details and Quantities */}
                        <div className="grid grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Label className="w-24 text-right">Rank:</Label>
                                    <Input defaultValue="1" className="w-20" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label className="w-24 text-right">Location:</Label>
                                    <Input readOnly defaultValue="STOCK" className="bg-muted"/>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label className="w-24 text-right">Description:</Label>
                                    <Input />
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label className="w-24 text-right">Location Type:</Label>
                                    <Input readOnly defaultValue="Stock" className="bg-muted"/>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <div className="flex items-center space-x-2"><Checkbox id="non-nettable"/><Label htmlFor="non-nettable" className="font-normal">Non-Nettable</Label></div>
                                    <div className="flex items-center space-x-2"><Checkbox id="permanent" defaultChecked/><Label htmlFor="permanent" className="font-normal">Permanent</Label></div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Label className="text-sm text-muted-foreground">Location On Hand:</Label>
                                    <Input readOnly value="0.000" className="h-8 bg-muted"/>
                                    <Input readOnly value="EA" className="h-8 bg-muted w-20"/>
                                </div>
                                <LabeledInput label="Location Reserved:" value="0.000" />
                                <LabeledInput label="Total Reserved Customer Order:" value="0.000" />
                                <LabeledInput label="Total Non-Nettable Stock:" value="0.000" />
                            </div>
                        </div>

                        <Separator />

                        {/* Tabs */}
                        <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
                            <button type="button" className="text-primary border-b-2 border-primary pb-1">Costs</button>
                            <button type="button">Material Transaction</button>
                            <button type="button">Accounts</button>
                            <button type="button">Containers</button>
                        </div>
                        
                        {/* Costs Section */}
                        <div className="grid grid-cols-2 gap-8 pt-4">
                            <div className="space-y-3">
                                 <FormField
                                    name="costType"
                                    control={methods.control}
                                    render={({ field }) => (
                                        <FormFieldRow label="Cost Type:">
                                            <RadioGroup onValueChange={field.onChange} value={field.value} className="flex items-center gap-4">
                                                <FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="actual" id="actual" /></FormControl><Label htmlFor="actual" className="font-normal">Actual</Label></FormItem>
                                                <FormItem className="flex items-center space-x-2"><FormControl><RadioGroupItem value="standard" id="standard" /></FormControl><Label htmlFor="standard" className="font-normal">Standard</Label></FormItem>
                                            </RadioGroup>
                                        </FormFieldRow>
                                    )}
                                />
                                <FormField
                                    name="costMethod"
                                    control={methods.control}
                                    render={({ field }) => (
                                        <FormFieldRow label="Cost Method:">
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <FormControl><SelectTrigger className="w-[180px] bg-muted"><SelectValue/></SelectTrigger></FormControl>
                                                <SelectContent><SelectItem value="average">Average</SelectItem></SelectContent>
                                            </Select>
                                        </FormFieldRow>
                                    )}
                                />
                                <FormField
                                    name="unitCost"
                                    control={methods.control}
                                    render={({ field }) => (
                                        <FormFieldRow label="Unit Cost:">
                                            <Input {...field} />
                                        </FormFieldRow>
                                    )}
                                />
                                <FormFieldRow label="Total Cost:"><Input readOnly value="0.000" className="bg-muted" /></FormFieldRow>
                            </div>
                            <div className="space-y-2">
                                <LabeledInput label="Material Cost:" value="0.00000" />
                                <LabeledInput label="Labor Cost:" value="0.00000" />
                                <LabeledInput label="Fix Ovhd Cost:" value="0.00000" />
                                <LabeledInput label="Var Ovhd Cost:" value="0.00000" />
                                <LabeledInput label="Outside Cost:" value="0.00000" />
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </FormProvider>
    );
}
