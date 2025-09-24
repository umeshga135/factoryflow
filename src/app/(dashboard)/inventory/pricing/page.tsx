
'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, CalendarIcon } from 'lucide-react';
import Link from 'next/link';

const FormRow = ({ label, children, className = '' }: { label: string, children: React.ReactNode, className?: string }) => (
    <div className={`grid grid-cols-[100px_1fr] items-center gap-2 ${className}`}>
        <Label className="text-right text-sm">{label}</Label>
        {children}
    </div>
);

const PriceBreakRow = () => (
    <TableRow>
        <TableCell><Input value="0.000" className="h-8 bg-muted text-right tabular-nums" /></TableCell>
        <TableCell>
             <Select defaultValue="unit-price-1">
                <SelectTrigger className="h-8 w-[150px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="unit-price-1">Unit Price 1</SelectItem>
                </SelectContent>
            </Select>
        </TableCell>
        <TableCell>
            <Select defaultValue="percent">
                <SelectTrigger className="h-8 w-[120px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="percent">Percent</SelectItem>
                </SelectContent>
            </Select>
        </TableCell>
        <TableCell><Input value="0.00000" readOnly className="h-8 bg-muted text-right tabular-nums"/></TableCell>
        <TableCell><Input value="0.00000" readOnly className="h-8 bg-muted text-right tabular-nums"/></TableCell>
    </TableRow>
);


export default function PricingPage() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
                 <div className="flex items-center gap-4">
                    <Link href="/inventory/item-master" passHref>
                        <Button variant="outline" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <Label className="text-sm w-12">Item:</Label>
                            <Input readOnly value="ELE-ACT-01" className="h-8 bg-muted w-48"/>
                        </div>
                        <div className="flex items-center gap-2">
                            <Label className="text-sm w-12"></Label>
                            <Input readOnly value="VERTICAL ACTUATOR" className="h-8 bg-muted w-48"/>
                        </div>
                    </div>
                </div>
                <div className="space-y-2">
                    <div className="flex items-center gap-2">
                        <Label className="text-sm">Effective Date:</Label>
                        <div className="relative">
                            <Input value="4/11/2024" className="h-8 w-32"/>
                             <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 justify-end">
                        <Label className="text-sm">Currency:</Label>
                        <Input readOnly value="USD" className="h-8 bg-muted w-20 text-center"/>
                         <Label className="text-sm">U/M:</Label>
                        <Input readOnly value="EA" className="h-8 bg-muted w-20 text-center"/>
                    </div>
                </div>
            </div>
            
            {/* Body */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Unit Prices */}
                <div className="space-y-3">
                   {Array.from({length: 6}).map((_, i) => (
                        <FormRow key={i} label={`Unit Price ${i+1}:`}>
                            <div className="grid grid-cols-2 gap-2">
                                <Input readOnly value="0.00000" className="h-8 bg-muted text-right tabular-nums"/>
                                <Input readOnly value="0.00000" className="h-8 bg-muted text-right tabular-nums"/>
                            </div>
                        </FormRow>
                   ))}
                </div>

                {/* Costs and Actions */}
                <div className="space-y-3">
                    <FormRow label="Cost Basis:">
                        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
                            <Input readOnly value="0.00000" className="h-8 bg-muted text-right tabular-nums"/>
                            <Label className="text-sm">Margin:</Label>
                            <Input readOnly value="0.0000" className="h-8 bg-muted text-right tabular-nums"/>
                        </div>
                    </FormRow>
                     <FormRow label="Qty On Hand:"><Input readOnly value="0.000" className="h-8 bg-muted text-right tabular-nums"/></FormRow>
                     <FormRow label="Unit Cost:"><Input readOnly value="583.47000" className="h-8 bg-muted text-right tabular-nums"/></FormRow>
                     <FormRow label="Current Unit Cost:"><Input readOnly value="581.64808" className="h-8 bg-muted text-right tabular-nums"/></FormRow>
                     <FormRow label="Price Code:">
                        <div className="flex items-center gap-2">
                             <Input readOnly value="100" className="h-8 bg-muted w-24"/>
                             <Input readOnly value="FULLY DISCOUNTABLE" className="h-8 bg-muted flex-1"/>
                        </div>
                     </FormRow>
                     <div className="flex justify-end gap-2 pt-4">
                        <Button variant="secondary">Items</Button>
                        <Button variant="secondary">Recalculate</Button>
                     </div>
                </div>
            </div>

            {/* Price Breaks */}
             <div>
                <h3 className="text-primary font-semibold text-sm mb-2">Price Breaks</h3>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Break Qty</TableHead>
                            <TableHead>Base Code</TableHead>
                            <TableHead>Amt/Percent</TableHead>
                            <TableHead>Value</TableHead>
                            <TableHead>Unit Price</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {Array.from({length: 5}).map((_, i) => <PriceBreakRow key={i} />)}
                    </TableBody>
                </Table>
            </div>

             {/* Tabs for Detail/Audit */}
            <div className="border-b">
                 <nav className="-mb-px flex space-x-6">
                    <Link href="#" className="py-2 px-1 border-b-2 border-primary text-sm font-medium text-primary">Detail</Link>
                    <Link href="#" className="py-2 px-1 border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-foreground">Audit</Link>
                </nav>
            </div>

            {/* Vendor Contract */}
            <div className="space-y-4">
                <h3 className="text-primary font-semibold text-sm">Vendor Contract</h3>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Label>Date:</Label>
                        <div className="relative">
                            <Input className="h-8 w-32"/>
                             <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Label>Cost:</Label>
                        <Input readOnly value="0.00000" className="h-8 bg-muted"/>
                    </div>
                </div>
            </div>

             {/* Last Cost */}
            <div className="space-y-4 bg-yellow-200 p-4 rounded-md">
                <h3 className="font-semibold text-sm">Last Cost</h3>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                    <div className="flex items-center gap-2">
                        <Label className="w-28 text-right">Last Mfg Date:</Label>
                         <div className="relative">
                            <Input value="1/8/2024" className="h-8 w-32"/>
                             <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                        </div>
                    </div>
                     <div className="flex items-center gap-2">
                        <Label className="w-20 text-right">Cost:</Label>
                        <Input readOnly value="0.00000" className="h-8 bg-muted"/>
                    </div>
                     <div className="flex items-center gap-2">
                        <Label className="w-28 text-right">Last Rcvd Date:</Label>
                         <div className="relative">
                            <Input className="h-8 w-32"/>
                             <CalendarIcon className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground"/>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <Label className="w-20 text-right">Cost:</Label>
                        <Input readOnly value="0.00000" className="h-8 bg-muted"/>
                    </div>
                </div>
                 <div className="flex items-center gap-2">
                    <Label className="">Unit Cost Rsvd for Obs:</Label>
                    <Input readOnly value="0.00000" className="h-8 bg-muted"/>
                </div>
            </div>

        </div>
    );
}
