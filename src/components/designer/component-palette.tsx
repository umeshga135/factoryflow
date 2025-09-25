
import { Input } from '@/components/ui/input';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button, List, SlidersHorizontal, Languages, CheckSquare, CircleDot, Rows, Type, BarChart, BadgePercent, Image, Minus } from 'lucide-react';

const PaletteItem = ({ label, icon }: { label: string; icon: React.ReactNode }) => (
    <div className="flex items-center gap-2 p-2 hover:bg-muted rounded-md cursor-pointer">
        {icon}
        <span className="text-sm">{label}</span>
    </div>
)

const ButtonIcon = () => <div className="border rounded-sm px-1 text-xs bg-muted">Ab</div>
const ToggleIcon = () => <div className="w-4 h-4 bg-red-500 rounded-sm" />
const MultiStateIcon = () => <div className="w-4 h-4 border border-primary" />
const LedIcon = () => <div className="w-4 h-4 bg-black rounded-sm" />
const CylindricalTankIcon = () => <div className="w-3 h-4 border-2 border-primary rounded-t-sm border-b-0" />
const LevelIndicatorIcon = () => <div className="w-2 h-4 border-2 border-primary" />
const LinearScaleIcon = () => <div className="w-1 h-4 bg-primary" />


export function ComponentPalette() {
  return (
    <div className="p-2 flex flex-col h-full">
      <h3 className="text-sm font-semibold p-2">Component Palette</h3>
      <Input placeholder="Filter" className="mb-2 h-8" />
      <div className="flex-1 overflow-y-auto">
        <Accordion type="multiple" defaultValue={['buttons', 'display']} className="w-full">
            <PaletteItem label="Dropdown List" icon={<List />} />
            <PaletteItem label="Slider" icon={<SlidersHorizontal />} />
            <PaletteItem label="Language Selector" icon={<Languages />} />
            <AccordionItem value="buttons">
                <AccordionTrigger className="text-sm font-medium">Buttons</AccordionTrigger>
                <AccordionContent>
                    <PaletteItem label="Button" icon={<ButtonIcon />} />
                    <PaletteItem label="2-State Toggle" icon={<ToggleIcon />} />
                    <PaletteItem label="Multi-State Button" icon={<MultiStateIcon />} />
                    <PaletteItem label="One-Shot Button" icon={<ButtonIcon />} />
                    <PaletteItem label="Momentary Button" icon={<ButtonIcon />} />
                    <PaletteItem label="Toggle Button" icon={<ButtonIcon />} />
                    <PaletteItem label="Check Box" icon={<CheckSquare />} />
                    <PaletteItem label="Radio Button" icon={<CircleDot />} />
                    <PaletteItem label="Tab Strip" icon={<Rows />} />
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="display">
                <AccordionTrigger className="text-sm font-medium">Display</AccordionTrigger>
                <AccordionContent>
                    <PaletteItem label="Label" icon={<Type />} />
                    <PaletteItem label="Numeric Label" icon={<Type />} />
                    <PaletteItem label="Multi-State Indicator" icon={<BadgePercent />} />
                    <PaletteItem label="LED Display" icon={<LedIcon />} />
                    <PaletteItem label="Moving Analog Indicator" icon={<BarChart />} />
                    <PaletteItem label="Image" icon={<Image />} />
                    <PaletteItem label="Progress Bar" icon={<Minus className="bg-primary text-primary-foreground p-0.5 rounded-sm"/>} />
                    <PaletteItem label="Cylindrical Tank" icon={<CylindricalTankIcon />} />
                    <PaletteItem label="Level Indicator" icon={<LevelIndicatorIcon />} />
                    <PaletteItem label="Linear Scale" icon={<LinearScaleIcon />} />
                </AccordionContent>
            </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
