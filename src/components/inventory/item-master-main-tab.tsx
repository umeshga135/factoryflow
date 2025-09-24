
'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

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


export function ItemMasterMainTab() {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                {/* Required and Costs */}
                <div className="space-y-4">
                    <SectionTitle title="Required" />
                     <FormRow label="U/M">
                        <Select defaultValue="ea">
                            <SelectTrigger className="w-32"><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="ea">EA</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                    <FormRow label="Type">
                        <Select defaultValue="material">
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="material">Material</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                     <FormRow label="Source">
                        <Select defaultValue="manufactured">
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="manufactured">Manufactured</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                    <FormRow label="Product Code">
                        <Select defaultValue="p07e-aftp">
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="p07e-aftp">P07E-AFTP</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                     <FormRow label="ABC Code">
                        <Select defaultValue="c">
                            <SelectTrigger className="w-32"><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="c">C</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                </div>
                <div className="space-y-4">
                    <SectionTitle title="Costs" />
                    <FormRow label="Cost Type">
                        <Select defaultValue="actual">
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="actual">Actual</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                    <FormRow label="Cost Method">
                        <Select defaultValue="average">
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="average">Average</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                    <FormRow label="Unit Cost"><Input defaultValue="583.47000" /></FormRow>
                    <FormRow label="Current Unit Cost"><Input defaultValue="581.64808" /></FormRow>
                </div>

                {/* Miscellaneous and Measure */}
                <div className="space-y-4">
                    <SectionTitle title="Miscellaneous" className="mt-4" />
                    <FormRow label="Revision"><Input defaultValue="B" className="w-24" /></FormRow>
                    <FormRow label=""><div className="flex items-center space-x-2"><Checkbox id="rev-track"/><label htmlFor="rev-track" className="text-sm font-normal">Revision Track</label></div></FormRow>
                    <FormRow label=""><div className="flex items-center space-x-2"><Checkbox id="ecn"/><label htmlFor="ecn" className="text-sm font-normal">ECN</label></div></FormRow>
                    <FormRow label="Drawing Number"><Input defaultValue="113A0078" /></FormRow>
                    <FormRow label="Alternate Item"><Select><SelectTrigger><SelectValue/></SelectTrigger></Select></FormRow>
                    <FormRow label="Buyer"><Select defaultValue="jwind"><SelectTrigger><SelectValue/></SelectTrigger><SelectContent><SelectItem value="jwind">JWind</SelectItem></SelectContent></Select></FormRow>
                </div>
                 <div className="space-y-4">
                    <SectionTitle title="Measure" className="mt-4" />
                    <FormRow label="Lot Size"><Input type="number" defaultValue="1.00000000" /></FormRow>
                    <FormRow label="Unit Weight">
                        <div className="flex items-center">
                            <Input type="number" defaultValue="0.00000" />
                            <Select defaultValue="lb"><SelectTrigger className="w-24 ml-2"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="lb">lb</SelectItem></SelectContent></Select>
                        </div>
                    </FormRow>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-x-8">
                 {/* Checkboxes */}
                 <div className="space-y-2">
                     <div className="flex items-center space-x-2"><Checkbox id="stocked" defaultChecked/><label htmlFor="stocked" className="text-sm font-medium">Stocked</label></div>
                     <div className="flex items-center space-x-2"><Checkbox id="show-in-dd" defaultChecked/><label htmlFor="show-in-dd" className="text-sm font-medium">Show In Drop-Down Lists</label></div>
                     <div className="flex items-center space-x-2"><Checkbox id="allow-pick" defaultChecked/><label htmlFor="allow-pick" className="text-sm font-medium">Allow on Pick Workbench</label></div>
                     <div className="flex items-center gap-2">
                        <Label>Low Level:</Label>
                        <Input type="number" defaultValue="1" className="w-24" />
                     </div>
                     <div className="flex items-center space-x-2"><Checkbox id="data-int" defaultChecked/><label htmlFor="data-int" className="text-sm font-medium">Active for Data Integration</label></div>
                     <div className="flex items-center gap-2">
                        <Label>Item Tax Category:</Label>
                        <Input className="w-32" />
                     </div>
                 </div>
                 {/* Quantities */}
                 <div className="space-y-2">
                    <SectionTitle title="Quantities" />
                    <FormRow label="Quantity On Hand"><Input type="number" readOnly value="0.000" className="bg-muted"/></FormRow>
                    <FormRow label="Non-Nettable Stock"><Input type="number" readOnly value="0.000" className="bg-muted"/></FormRow>
                    <FormRow label="Safety Stock"><Input type="number" readOnly value="0.000" className="bg-muted"/></FormRow>
                    <FormRow label="Quantity Ordered"><Input type="number" readOnly value="0.000" className="bg-muted"/></FormRow>
                    <FormRow label="Quantity WIP"><Input type="number" readOnly value="0.000" className="bg-muted"/></FormRow>
                    <FormRow label="Allocated To Prod"><Input type="number" readOnly value="0.000" className="bg-muted"/></FormRow>
                    <FormRow label="Allocated To Customer Orders"><Input type="number" readOnly value="0.000" className="bg-muted"/></FormRow>
                    <FormRow label="Reserved For Customer Orders"><Input type="number" readOnly value="0.000" className="bg-muted"/></FormRow>
                 </div>
            </div>
        </div>
    );
}
