import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Palette } from 'lucide-react';

const PropertyRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="grid grid-cols-2 items-center gap-2 p-1 text-sm">
        <Label className="truncate">{label}</Label>
        {children}
    </div>
)

export function PropertyEditor() {
  return (
    <div className="p-2 flex-1 flex flex-col border-t">
      <h3 className="text-sm font-semibold p-2">Property Editor</h3>
      <Input placeholder="Filter" className="mb-2 h-8" />
       <div className="flex-1 overflow-y-auto">
        <Accordion type="multiple" defaultValue={['common', 'data', 'appearance']}>
            <AccordionItem value="common">
                <AccordionTrigger className="text-sm font-medium py-2">Common</AccordionTrigger>
                <AccordionContent className="space-y-2">
                    <PropertyRow label="Name"><Input defaultValue="Numeric Label" className="h-8"/></PropertyRow>
                    <PropertyRow label="Enabled"><Checkbox defaultChecked /></PropertyRow>
                    <PropertyRow label="Visible"><Checkbox defaultChecked /></PropertyRow>
                    <PropertyRow label="Border"><Input defaultValue="Line Border" className="h-8" /></PropertyRow>
                    <PropertyRow label="Mouseover Text"><Input className="h-8"/></PropertyRow>
                    <PropertyRow label="Cursor"><Input defaultValue="Default" className="h-8"/></PropertyRow>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="data">
                <AccordionTrigger className="text-sm font-medium py-2">Data</AccordionTrigger>
                <AccordionContent className="space-y-2">
                    <PropertyRow label="Value"><Input type="number" defaultValue="0.0" className="h-8"/></PropertyRow>
                    <PropertyRow label="Units"><Input className="h-8"/></PropertyRow>
                    <PropertyRow label="Prefix"><Input defaultValue="<HTML><B>" className="h-8"/></PropertyRow>
                    <PropertyRow label="Suffix"><Input defaultValue="</B>" className="h-8"/></PropertyRow>
                </AccordionContent>
            </AccordionItem>
             <AccordionItem value="appearance">
                <AccordionTrigger className="text-sm font-medium py-2">Appearance</AccordionTrigger>
                <AccordionContent className="space-y-2">
                    <PropertyRow label="Font">
                        <Select defaultValue="dialog">
                            <SelectTrigger className="h-8"><SelectValue /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="dialog">Dialog</SelectItem>
                                <SelectItem value="serif">Serif</SelectItem>
                                <SelectItem value="sans-serif">Sans Serif</SelectItem>
                            </SelectContent>
                        </Select>
                    </PropertyRow>
                    <PropertyRow label="Text Color">
                         <div className="relative">
                            <Palette className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input defaultValue="0,0,0,255" className="h-8 pl-8" />
                        </div>
                    </PropertyRow>
                     <PropertyRow label="Background Color">
                         <div className="relative">
                            <Palette className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input defaultValue="255,255,255,255" className="h-8 pl-8" />
                        </div>
                    </PropertyRow>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
