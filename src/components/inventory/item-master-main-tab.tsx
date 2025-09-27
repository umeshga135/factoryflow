
'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import type { ItemMaster } from '@/lib/types';
import { useFormContext } from 'react-hook-form';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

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
    const { control, watch } = useFormContext();
    const itemMaster = watch('itemMaster');
    const unitCost = watch('unitCost');
    const currentUnitCost = watch('itemCosts.unitCosts.current');
    
    if (!itemMaster) return null;

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                {/* Required and Costs */}
                <div className="space-y-4">
                    <SectionTitle title="Required" />
                     <FormRow label="U/M">
                        <FormField control={control} name="itemMaster.uom" render={({ field }) => (
                            <FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-32"><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="EA">EA</SelectItem></SelectContent></Select></FormItem>
                        )}/>
                    </FormRow>
                    <FormRow label="Type">
                         <FormField control={control} name="itemMaster.type" render={({ field }) => (
                            <FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="Material">Material</SelectItem></SelectContent></Select></FormItem>
                        )}/>
                    </FormRow>
                     <FormRow label="Source">
                        <FormField control={control} name="itemMaster.source" render={({ field }) => (
                            <FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="Manufactured">Manufactured</SelectItem></SelectContent></Select></FormItem>
                        )}/>
                    </FormRow>
                    <FormRow label="Product Code">
                        <FormField control={control} name="itemMaster.productCode" render={({ field }) => (
                            <FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="P07E-AFTP">P07E-AFTP</SelectItem></SelectContent></Select></FormItem>
                        )}/>
                    </FormRow>
                     <FormRow label="ABC Code">
                         <FormField control={control} name="itemMaster.abcCode" render={({ field }) => (
                            <FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-32"><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="A">A</SelectItem><SelectItem value="B">B</SelectItem><SelectItem value="C">C</SelectItem></SelectContent></Select></FormItem>
                        )}/>
                    </FormRow>
                </div>
                <div className="space-y-4">
                    <SectionTitle title="Costs" />
                    <FormRow label="Cost Type">
                        <FormField control={control} name="itemMaster.costType" render={({ field }) => (
                            <FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="Actual">Actual</SelectItem><SelectItem value="Standard">Standard</SelectItem></SelectContent></Select></FormItem>
                        )}/>
                    </FormRow>
                    <FormRow label="Cost Method">
                        <FormField control={control} name="itemMaster.costMethod" render={({ field }) => (
                            <FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="Average">Average</SelectItem><SelectItem value="FIFO">FIFO</SelectItem><SelectItem value="LIFO">LIFO</SelectItem></SelectContent></Select></FormItem>
                        )}/>
                    </FormRow>
                    <FormRow label="Unit Cost"><FormField control={control} name="unitCost" render={({ field }) => (<FormItem><FormControl><Input type="number" {...field} /></FormControl></FormItem>)}/></FormRow>
                    <FormRow label="Current Unit Cost"><Input value={currentUnitCost?.toFixed(5) || '0.00000'} readOnly className="bg-muted"/></FormRow>
                </div>

                {/* Miscellaneous and Measure */}
                <div className="space-y-4">
                    <SectionTitle title="Miscellaneous" className="mt-4" />
                    <FormRow label="Revision"><FormField control={control} name="itemMaster.revision" render={({ field }) => (<FormItem><FormControl><Input {...field} className="w-24" /></FormControl></FormItem>)}/></FormRow>
                    <FormRow label=""><FormField control={control} name="itemMaster.revisionTrack" render={({ field }) => (<FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><label className="text-sm font-normal">Revision Track</label></FormItem>)}/></FormRow>
                    <FormRow label=""><FormField control={control} name="itemMaster.ecn" render={({ field }) => (<FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl><label className="text-sm font-normal">ECN</label></FormItem>)}/></FormRow>
                    <FormRow label="Drawing Number"><FormField control={control} name="itemMaster.drawingNumber" render={({ field }) => (<FormItem><FormControl><Input {...field} /></FormControl></FormItem>)}/></FormRow>
                    <FormRow label="Alternate Item"><FormField control={control} name="itemMaster.alternateItem" render={({ field }) => (<FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent></SelectContent></Select></FormItem>)}/></FormRow>
                    <FormRow label="Buyer"><FormField control={control} name="itemMaster.buyer" render={({ field }) => (<FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="JWind">JWind</SelectItem></SelectContent></Select></FormItem>)}/></FormRow>
                </div>
                 <div className="space-y-4">
                    <SectionTitle title="Measure" className="mt-4" />
                    <FormRow label="Lot Size"><FormField control={control} name="itemMaster.lotSize" render={({ field }) => (<FormItem><FormControl><Input type="number" {...field} /></FormControl></FormItem>)}/></FormRow>
                    <FormRow label="Unit Weight">
                        <div className="flex items-center">
                            <FormField control={control} name="itemMaster.unitWeight" render={({ field }) => (<FormItem><FormControl><Input type="number" {...field} /></FormControl></FormItem>)}/>
                             <FormField control={control} name="itemMaster.unitWeightUom" render={({ field }) => (
                                <FormItem><Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger className="w-24 ml-2"><SelectValue/></SelectTrigger></FormControl><SelectContent><SelectItem value="lb">lb</SelectItem><SelectItem value="kg">kg</SelectItem></SelectContent></Select></FormItem>
                            )}/>
                        </div>
                    </FormRow>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-x-8">
                 {/* Checkboxes */}
                 <div className="space-y-2">
                     <FormField control={control} name="itemMaster.stocked" render={({ field }) => (<FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange}/></FormControl><label className="text-sm font-medium">Stocked</label></FormItem>)}/>
                     <FormField control={control} name="itemMaster.showInDropDown" render={({ field }) => (<FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange}/></FormControl><label className="text-sm font-medium">Show In Drop-Down Lists</label></FormItem>)}/>
                     <FormField control={control} name="itemMaster.allowOnPickWorkbench" render={({ field }) => (<FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange}/></FormControl><label className="text-sm font-medium">Allow on Pick Workbench</label></FormItem>)}/>
                     <div className="flex items-center gap-2">
                        <Label>Low Level:</Label>
                        <FormField control={control} name="itemMaster.lowLevel" render={({ field }) => (<FormItem><FormControl><Input type="number" {...field} className="w-24" /></FormControl></FormItem>)}/>
                     </div>
                      <FormField control={control} name="itemMaster.activeForDataIntegration" render={({ field }) => (<FormItem className="flex items-center space-x-2"><FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange}/></FormControl><label className="text-sm font-medium">Active for Data Integration</label></FormItem>)}/>
                     <div className="flex items-center gap-2">
                        <Label>Item Tax Category:</Label>
                         <FormField control={control} name="itemMaster.itemTaxCategory" render={({ field }) => (<FormItem><FormControl><Input {...field} className="w-32" /></FormControl></FormItem>)}/>
                     </div>
                 </div>
                 {/* Quantities */}
                 <div className="space-y-2">
                    <SectionTitle title="Quantities" />
                    <FormRow label="Quantity On Hand"><Input type="number" readOnly value={itemMaster.quantities.onHand?.toFixed(3) || '0.000'} className="bg-muted"/></FormRow>
                    <FormRow label="Non-Nettable Stock"><Input type="number" readOnly value={itemMaster.quantities.nonNettable?.toFixed(3) || '0.000'} className="bg-muted"/></FormRow>
                    <FormRow label="Safety Stock"><Input type="number" readOnly value={itemMaster.quantities.safetyStock?.toFixed(3) || '0.000'} className="bg-muted"/></FormRow>
                    <FormRow label="Quantity Ordered"><Input type="number" readOnly value={itemMaster.quantities.ordered?.toFixed(3) || '0.000'} className="bg-muted"/></FormRow>
                    <FormRow label="Quantity WIP"><Input type="number" readOnly value={itemMaster.quantities.wip?.toFixed(3) || '0.000'} className="bg-muted"/></FormRow>
                    <FormRow label="Allocated To Prod"><Input type="number" readOnly value={itemMaster.quantities.allocatedToProd?.toFixed(3) || '0.000'} className="bg-muted"/></FormRow>
                    <FormRow label="Allocated To Customer Orders"><Input type="number" readOnly value={itemMaster.quantities.allocatedToCust?.toFixed(3) || '0.000'} className="bg-muted"/></FormRow>
                    <FormRow label="Reserved For Customer Orders"><Input type="number" readOnly value={itemMaster.quantities.reservedForCust?.toFixed(3) || '0.000'} className="bg-muted"/></FormRow>
                 </div>
            </div>
        </div>
    );
}
