

'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { itemMasterData } from '@/lib/inventory-item-master-data';

const HeaderField = ({ label, children, className = '' }: { label: string, children: React.ReactNode, className?: string }) => (
    <div className={`flex items-center gap-2 ${className}`}>
        <Label className="text-sm font-medium w-28 text-right">{label}:</Label>
        {children}
    </div>
);

const CostInput = ({ value }: { value: string }) => (
    <Input readOnly value={value} className="h-8 bg-muted text-right tabular-nums" />
);

const CostRow = ({ label, group, assemblyValue, accumulatedValue }: { label: string, group: string, assemblyValue: string, accumulatedValue: string }) => (
    <div className="grid grid-cols-[80px_1fr_1fr] items-center gap-x-4">
        {label && <Label className="text-right text-sm font-medium">{label}</Label>}
        <div className="col-start-2"><CostInput value={assemblyValue} /></div>
        <div><CostInput value={accumulatedValue} /></div>
    </div>
);

export default function ItemCostsPage() {
    const item = itemMasterData;
    const costs = item.itemCosts;
    return (
        <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between gap-4">
                 <div className="flex items-center gap-4">
                    <Link href="/inventory/item-master" passHref>
                        <Button variant="outline" size="icon">
                            <ArrowLeft className="h-4 w-4" />
                        </Button>
                    </Link>
                    <div className="space-y-2">
                        <HeaderField label="Item"><Input readOnly value={item.sku} className="h-8 bg-muted"/></HeaderField>
                        <HeaderField label="Description"><Input readOnly value={item.name} className="h-8 bg-muted"/></HeaderField>
                    </div>
                </div>
                <div className="space-y-2">
                    <HeaderField label="Quantity On Hand"><Input readOnly value={item.itemMaster.quantities.onHand.toFixed(3)} className="h-8 bg-muted text-right"/></HeaderField>
                    <div className="flex items-center gap-2">
                        <Label className="text-sm font-medium w-28 text-right">Revision:</Label>
                        <Input readOnly value={item.itemMaster.revision} className="h-8 bg-muted w-24"/>
                        <Label className="text-sm font-medium ml-2">U/M:</Label>
                        <Select value={item.itemMaster.uom}>
                            <SelectTrigger className="w-24 h-8"><SelectValue /></SelectTrigger>
                            <SelectContent><SelectItem value="EA">EA</SelectItem></SelectContent>
                        </Select>
                    </div>
                </div>
                 <div className="self-end">
                    <Button>Items</Button>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b">
                 <nav className="-mb-px flex space-x-6">
                    <Link href="#" className="py-2 px-1 border-b-2 border-primary text-sm font-medium text-primary">Cost Detail</Link>
                    <Link href="#" className="py-2 px-1 border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-foreground">Cost Maint</Link>
                    <Link href="#" className="py-2 px-1 border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-foreground">Compare</Link>
                    <Link href="#" className="py-2 px-1 border-b-2 border-transparent text-sm font-medium text-muted-foreground hover:text-foreground">Std Cost</Link>
                </nav>
            </div>
            
            {/* Body */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
                {/* Cost Breakdown */}
                <div className="space-y-3">
                    <div className="grid grid-cols-[80px_1fr_1fr] items-center gap-x-4">
                        <div/>
                        <Label className="text-center font-semibold">ASSEMBLY</Label>
                        <Label className="text-center font-semibold">ACCUMULATED</Label>
                    </div>

                    {/* Labor */}
                    <div className="grid grid-cols-[80px_1fr] gap-x-4">
                         <Label className="text-right font-semibold pt-1">Labor</Label>
                         <div className="space-y-2">
                            <CostRow label="Setup" group="Labor" assemblyValue={costs.labor.setup.assembly.toFixed(5)} accumulatedValue={costs.labor.setup.accumulated.toFixed(5)} />
                            <CostRow label="Run" group="Labor" assemblyValue={costs.labor.run.assembly.toFixed(5)} accumulatedValue={costs.labor.run.accumulated.toFixed(5)} />
                        </div>
                    </div>

                    {/* Type */}
                     <div className="grid grid-cols-[80px_1fr] gap-x-4">
                         <Label className="text-right font-semibold pt-1">Type</Label>
                         <div className="space-y-2">
                            <CostRow label="Material" group="Type" assemblyValue={costs.type.material.assembly.toFixed(5)} accumulatedValue={costs.type.material.accumulated.toFixed(5)} />
                            <CostRow label="Tool" group="Type" assemblyValue={costs.type.tool.assembly.toFixed(5)} accumulatedValue={costs.type.tool.accumulated.toFixed(5)} />
                            <CostRow label="Fixture" group="Type" assemblyValue={costs.type.fixture.assembly.toFixed(5)} accumulatedValue={costs.type.fixture.accumulated.toFixed(5)} />
                            <CostRow label="Other" group="Type" assemblyValue={costs.type.other.assembly.toFixed(5)} accumulatedValue={costs.type.other.accumulated.toFixed(5)} />
                        </div>
                    </div>

                     {/* Overhead */}
                    <div className="grid grid-cols-[80px_1fr] gap-x-4">
                         <Label className="text-right font-semibold pt-1">Overhead</Label>
                         <div className="space-y-2">
                            <CostRow label="Fixed" group="Overhead" assemblyValue={costs.overhead.fixed.assembly.toFixed(5)} accumulatedValue={costs.overhead.fixed.accumulated.toFixed(5)} />
                            <CostRow label="Variable" group="Overhead" assemblyValue={costs.overhead.variable.assembly.toFixed(5)} accumulatedValue={costs.overhead.variable.accumulated.toFixed(5)} />
                            <CostRow label="Outside" group="Overhead" assemblyValue={costs.overhead.outside.assembly.toFixed(5)} accumulatedValue={costs.overhead.outside.accumulated.toFixed(5)} />
                        </div>
                    </div>
                </div>

                {/* Summaries */}
                <div className="space-y-8">
                     {/* Unit Costs */}
                    <div className="space-y-3 max-w-sm">
                        <h3 className="text-primary font-semibold border-b">Unit Costs</h3>
                        <div className="grid grid-cols-2 items-center">
                            <Label>Current Unit Cost:</Label>
                            <CostInput value={costs.unitCosts.current.toFixed(5)} />
                        </div>
                        <div className="grid grid-cols-2 items-center">
                            <Label>Unit Cost:</Label>
                            <CostInput value={costs.unitCosts.standard.toFixed(5)} />
                        </div>
                    </div>
                    {/* Cost Totals */}
                    <div className="space-y-3 max-w-sm">
                        <h3 className="text-primary font-semibold border-b">Cost Totals</h3>
                         <div className="grid grid-cols-2 items-center">
                            <Label>Assembly Subtotal:</Label>
                            <CostInput value={costs.totals.assemblySubtotal.toFixed(5)} />
                        </div>
                         <div className="grid grid-cols-2 items-center">
                            <Label>Assy Matl Subtotal:</Label>
                            <CostInput value={costs.totals.assyMatlSubtotal.toFixed(5)} />
                        </div>
                         <div className="grid grid-cols-2 items-center">
                            <Label>Assembly Total:</Label>
                            <CostInput value={costs.totals.assemblyTotal.toFixed(5)} />
                        </div>
                         <div className="grid grid-cols-2 items-center">
                            <Label>Accumulated Total:</Label>
                            <CostInput value={costs.totals.accumulatedTotal.toFixed(5)} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
