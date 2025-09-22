import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const PropertyRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div className="grid grid-cols-2 items-center gap-2 p-1 text-sm">
        <Label className="truncate">{label}</Label>
        {children}
    </div>
)

export function PropertyEditor() {
  return (
    <div className="p-2 flex-1 flex flex-col">
      <h3 className="text-sm font-semibold p-2">Vision Property Editor</h3>
      <Input placeholder="Filter" className="mb-2 h-8" />
       <div className="flex-1 overflow-y-auto">
        <Accordion type="multiple" defaultValue={['common', 'data']}>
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
        </Accordion>
      </div>
    </div>
  );
}