

'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import type { ItemMaster } from '@/lib/types';

const FormRow = ({ label, children, className = '' }: { label: string, children: React.ReactNode, className?: string }) => (
    <div className={`grid grid-cols-[1fr_2fr] items-center gap-2 ${className}`}>
        <Label className="text-right">{label}</Label>
        {children}
    </div>
);

const SectionTitle = ({ title, className }: { title: string, className?: string }) => (
    <div className={`flex items-center gap-2 ${className}`}>
        <h3 className="text-primary font-semibold whitespace-nowrap">{title}</h3>
        <Separator className="flex-1" />
    </div>
)


export function ItemMasterSalesTab({ item }: { item: ItemMaster }) {
    const { sales } = item;
    return (
        <div className="grid grid-cols-2 gap-x-12 gap-y-6">
            {/* Left Column */}
            <div className="space-y-6">
                {/* Codes */}
                <div className="space-y-4">
                    <SectionTitle title="Codes" />
                    <FormRow label="Std Due Period:"><Input value={sales.stdDuePeriod} /></FormRow>
                    <FormRow label="Commodity:">
                        <div className="flex items-center gap-2">
                             <Select value={sales.commodityCode}>
                                <SelectTrigger className="w-32"><SelectValue/></SelectTrigger>
                                <SelectContent><SelectItem value="0220">0220</SelectItem></SelectContent>
                            </Select>
                            <Input readOnly value={sales.commodityDescription} className="bg-muted flex-1" />
                        </div>
                    </FormRow>
                    <FormRow label="Taxable:">
                        <div className="flex items-center gap-2">
                            <Select><SelectTrigger className="w-32"><SelectValue/></SelectTrigger></Select>
                            <Input readOnly className="bg-muted flex-1"/>
                        </div>
                    </FormRow>
                    <FormRow label="Origin:"><Input value={sales.origin} /></FormRow>
                    <FormRow label=""><Input readOnly className="bg-muted"/></FormRow>
                    <FormRow label="Origin Criteria:"><Select><SelectTrigger><SelectValue placeholder={sales.originCriteria}/></SelectTrigger></Select></FormRow>
                    <FormRow label="USMCA Country of Origin:"><Select><SelectTrigger><SelectValue placeholder={sales.usmcaCountry}/></SelectTrigger></Select></FormRow>
                </div>

                {/* Trade Compliance */}
                <div className="space-y-4">
                    <SectionTitle title="Trade Compliance" />
                    <FormRow label="Commodity Jurisdiction:"><Input value={sales.tradeCompliance.jurisdiction}/></FormRow>
                    <FormRow label="ECCN or USML CAT:"><Input value={sales.tradeCompliance.eccn} /></FormRow>
                    <FormRow label="Program (ITAR/EAR600 Series):"><Input value={sales.tradeCompliance.program} /></FormRow>
                    <FormRow label="Schedule B Number:"><Input value={sales.tradeCompliance.scheduleB} /></FormRow>
                    <FormRow label="HTS Code:">
                         <Select value={sales.tradeCompliance.htsCode}>
                            <SelectTrigger><SelectValue/></SelectTrigger>
                            <SelectContent><SelectItem value="8501.20.2000">8501.20.2000</SelectItem></SelectContent>
                        </Select>
                    </FormRow>
                    <FormRow label="Country Of Origin:"><Select><SelectTrigger><SelectValue placeholder={sales.tradeCompliance.countryOfOrigin}/></SelectTrigger></Select></FormRow>
                </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
                {/* Totals */}
                <div className="space-y-4">
                    <SectionTitle title="Totals" />
                    <FormRow label="Purchased YTD:"><Input readOnly value={sales.totals.purchasedYtd.toFixed(3)} className="bg-muted"/></FormRow>
                    <FormRow label="Manufactured YTD:"><Input readOnly value={sales.totals.manufacturedYtd.toFixed(3)} className="bg-muted"/></FormRow>
                    <FormRow label="Used YTD:"><Input readOnly value={sales.totals.usedYtd.toFixed(3)} className="bg-muted"/></FormRow>
                    <FormRow label="Sold YTD:"><Input readOnly value={sales.totals.soldYtd.toFixed(3)} className="bg-muted"/></FormRow>
                </div>

                {/* Last Year Total */}
                 <div className="space-y-4">
                    <SectionTitle title="Last Year Total" />
                    <FormRow label="Purchased YTD:"><Input readOnly value={sales.lastYearTotals.purchased.toFixed(3)} /></FormRow>
                    <FormRow label="Manufactured YTD:"><Input readOnly value={sales.lastYearTotals.manufactured.toFixed(3)} /></FormRow>
                    <FormRow label="Used YTD:"><Input readOnly value={sales.lastYearTotals.used.toFixed(3)} /></FormRow>
                    <FormRow label="Sold YTD:"><Input readOnly value={sales.lastYearTotals.sold.toFixed(3)} /></FormRow>
                </div>

                {/* Excise Tax */}
                 <div className="space-y-4">
                    <SectionTitle title="Excise Tax" />
                    <div className="flex justify-end">
                        <div className="flex items-center space-x-2"><Checkbox id="excise-tax" checked={sales.exciseTax.subject}/><Label htmlFor="excise-tax" className="font-normal">Subject To Excise Tax</Label></div>
                    </div>
                    <FormRow label="Excise Tax Percent:"><Input value={sales.exciseTax.percent.toFixed(2)}/></FormRow>
                </div>

                {/* Miscellaneous */}
                <div className="space-y-4">
                    <SectionTitle title="Miscellaneous" />
                    <FormRow label="Wholesale Price:"><Input readOnly value={sales.misc.wholesalePrice.toFixed(5)} className="bg-muted"/></FormRow>
                    <div className="flex flex-col items-end space-y-2">
                        <div className="flex items-center space-x-2"><Checkbox id="includes-content" checked={sales.misc.includesContent}/><Label htmlFor="includes-content" className="font-normal">Includes Item Content</Label></div>
                        <div className="flex items-center space-x-2"><Checkbox id="producer" checked={sales.misc.producer}/><Label htmlFor="producer" className="font-normal">Producer</Label></div>
                        <div className="flex items-center space-x-2"><Checkbox id="rvc-reqs" checked={sales.misc.rvcRequirements}/><Label htmlFor="rvc-reqs" className="font-normal">Subject To RVC Requirements</Label></div>
                    </div>
                </div>
            </div>
        </div>
    );
}
