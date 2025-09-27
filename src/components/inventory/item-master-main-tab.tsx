

'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import type { ItemMaster } from '@/lib/types';

const FormRow = ({ label, children, className = '' }: { label: string, children: React.ReactNode, className?: string }) => (
    <div className={`flex items-center gap-2 ${className}`}>
        <Label className="w-28 text-right">{label}</Label>
        {children}
    </div>
);

const SectionTitle = ({ title, className }: { title: string, className?: string }) => (
    <div className={`flex items-center gap-2 ${className}`}>
        <h3 className="text-primary font-semibold">{title}</h3>
        <Separator className="flex-1" />
    </div>
)


export function ItemMasterMainTab({ item }: { item: ItemMaster }) {
    const { itemMaster } = item;
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                {/* Required and Costs */}
                <div className="space-y-4">
                    <SectionTitle title="Required" />
                     <FormRow label="U/M">
                        <Select value={itemMaster.uom}>
                            <SelectTrigger className="w-32"><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="EA">EA</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                    <FormRow label="Type">
                        <Select value={itemMaster.type}>
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="Material">Material</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                     <FormRow label="Source">
                        <Select value={itemMaster.source}>
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="Manufactured">Manufactured</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                    <FormRow label="Product Code">
                        <Select value={itemMaster.productCode}>
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="P07E-AFTP">P07E-AFTP</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                     <FormRow label="ABC Code">
                        <Select value={itemMaster.abcCode}>
                            <SelectTrigger className="w-32"><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="C">C</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                </div>
                <div className="space-y-4">
                    <SectionTitle title="Costs" />
                    <FormRow label="Cost Type">
                        <Select value={itemMaster.costType}>
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="Actual">Actual</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                    <FormRow label="Cost Method">
                        <Select value={itemMaster.costMethod}>
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="Average">Average</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                    <FormRow label="Unit Cost"><Input value={item.unitCost.toFixed(5)} /></FormRow>
                    <FormRow label="Current Unit Cost"><Input value={item.itemCosts.unitCosts.current.toFixed(5)} /></FormRow>
                </div>

                {/* Miscellaneous and Measure */}
                <div className="space-y-4">
                    <SectionTitle title="Miscellaneous" className="mt-4" />
                    <FormRow label="Revision"><Input value={itemMaster.revision} className="w-24" /></FormRow>
                    <FormRow label=""><div className="flex items-center space-x-2"><Checkbox id="rev-track" checked={itemMaster.revisionTrack}/><label htmlFor="rev-track" className="text-sm font-normal">Revision Track</label></div></FormRow>
                    <FormRow label=""><div className="flex items-center space-x-2"><Checkbox id="ecn" checked={itemMaster.ecn}/><label htmlFor="ecn" className="text-sm font-normal">ECN</label></div></FormRow>
                    <FormRow label="Drawing Number"><Input value={itemMaster.drawingNumber} /></FormRow>
                    <FormRow label="Alternate Item"><Select><SelectTrigger><SelectValue/></SelectTrigger></Select></FormRow>
                    <FormRow label="Buyer"><Select value={itemMaster.buyer}><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="JWind">JWind</SelectItem></SelectContent></Select></FormRow>
                </div>
                 <div className="space-y-4">
                    <SectionTitle title="Measure" className="mt-4" />
                    <FormRow label="Lot Size"><Input type="number" value={itemMaster.lotSize.toFixed(8)} /></FormRow>
                    <FormRow label="Unit Weight">
                        <div className="flex items-center">
                            <Input type="number" value={itemMaster.unitWeight.toFixed(5)} />
                            <Select value={itemMaster.unitWeightUom}><SelectTrigger className="w-24 ml-2"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="lb">lb</SelectItem></SelectContent></Select>
                        </div>
                    </FormRow>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-x-8">
                 {/* Checkboxes */}
                 <div className="space-y-2">
                     <div className="flex items-center space-x-2"><Checkbox id="stocked" checked={itemMaster.stocked}/><label htmlFor="stocked" className="text-sm font-medium">Stocked</label></div>
                     <div className="flex items-center space-x-2"><Checkbox id="show-in-dd" checked={itemMaster.showInDropDown}/><label htmlFor="show-in-dd" className="text-sm font-medium">Show In Drop-Down Lists</label></div>
                     <div className="flex items-center space-x-2"><Checkbox id="allow-pick" checked={itemMaster.allowOnPickWorkbench}/><label htmlFor="allow-pick" className="text-sm font-medium">Allow on Pick Workbench</label></div>
                     <div className="flex items-center gap-2">
                        <Label>Low Level:</Label>
                        <Input type="number" value={itemMaster.lowLevel} className="w-24" />
                     </div>
                     <div className="flex items-center space-x-2"><Checkbox id="data-int" checked={itemMaster.activeForDataIntegration}/><label htmlFor="data-int" className="text-sm font-medium">Active for Data Integration</label></div>
                     <div className="flex items-center gap-2">
                        <Label>Item Tax Category:</Label>
                        <Input className="w-32" />
                     </div>
                 </div>
                 {/* Quantities */}
                 <div className="space-y-2">
                    <SectionTitle title="Quantities" />
                    <FormRow label="Quantity On Hand"><Input type="number" readOnly value={itemMaster.quantities.onHand.toFixed(3)} className="bg-muted"/></FormRow>
                    <FormRow label="Non-Nettable Stock"><Input type="number" readOnly value={itemMaster.quantities.nonNettable.toFixed(3)} className="bg-muted"/></FormRow>
                    <FormRow label="Safety Stock"><Input type="number" readOnly value={itemMaster.quantities.safetyStock.toFixed(3)} className="bg-muted"/></FormRow>
                    <FormRow label="Quantity Ordered"><Input type="number" readOnly value={itemMaster.quantities.ordered.toFixed(3)} className="bg-muted"/></FormRow>
                    <FormRow label="Quantity WIP"><Input type="number" readOnly value={itemMaster.quantities.wip.toFixed(3)} className="bg-muted"/></FormRow>
                    <FormRow label="Allocated To Prod"><Input type="number" readOnly value={itemMaster.quantities.allocatedToProd.toFixed(3)} className="bg-muted"/></FormRow>
                    <FormRow label="Allocated To Customer Orders"><Input type="number" readOnly value={itemMaster.quantities.allocatedToCust.toFixed(3)} className="bg-muted"/></FormRow>
                    <FormRow label="Reserved For Customer Orders"><Input type="number" readOnly value={itemMaster.quantities.reservedForCust.toFixed(3)} className="bg-muted"/></FormRow>
                 </div>
            </div>
        </div>
    );
}
