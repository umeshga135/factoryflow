
'use client';

import { useState, useMemo } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Search, Minus, Plus } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface RecordScrapDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const scrapReasons = [
  'Bad Bearing', 'Conveyor', 'Drive Stop', 'Jam', 'Location A', 'Material Request', 'Oil Failure', 'Unattended',
  'Barrel Alignment', 'Cooling Tunnel', 'Gate 1', 'Label Jam', 'Location B', 'Motor Hot', 'Safety',
  'Calibration', 'Coupling Alignment', 'Inspection', 'Light Curtain', 'Maintenance', 'None', 'Safety Mat'
];

export function RecordScrapDialog({ isOpen, setIsOpen }: RecordScrapDialogProps) {
    const { toast } = useToast();
    const [quantity, setQuantity] = useState(1);
    const [selectedReason, setSelectedReason] = useState<string>('Inspection');
    const [filter, setFilter] = useState('');

    const filteredReasons = useMemo(() => 
        scrapReasons.filter(reason => reason.toLowerCase().includes(filter.toLowerCase())),
        [filter]
    );

    const handleRecordScrap = () => {
        toast({
            title: 'Scrap Recorded',
            description: `${quantity} unit(s) scrapped due to: ${selectedReason}`,
        });
        setIsOpen(false);
    }
    
    const handleQuantityChange = (amount: number) => {
        setQuantity(prev => Math.max(1, prev + amount));
    }

    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogContent className="max-w-3xl">
                <DialogHeader className="bg-primary text-primary-foreground p-4 rounded-t-lg">
                    <DialogTitle>Record Scrap</DialogTitle>
                </DialogHeader>
                <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold">Select a Reason</h3>
                        <div className="relative">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input 
                                placeholder="scrap reason filter" 
                                className="pl-8 w-64"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            />
                        </div>
                    </div>
                    <RadioGroup value={selectedReason} onValueChange={setSelectedReason}>
                        <div className="grid grid-cols-3 gap-x-8 gap-y-2 border p-4 rounded-md max-h-64 overflow-y-auto">
                            {filteredReasons.map(reason => (
                                <div key={reason} className="flex items-center space-x-2">
                                    <RadioGroupItem value={reason} id={reason} />
                                    <Label htmlFor={reason} className="font-normal">{reason}</Label>
                                </div>
                            ))}
                        </div>
                    </RadioGroup>
                </div>
                <DialogFooter className="border-t pt-4 px-6 pb-6 flex justify-end items-center gap-4">
                    <div className="flex items-center gap-2">
                        <Label>Enter Quantity</Label>
                        <div className="flex items-center">
                            <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => handleQuantityChange(-1)}><Minus className="h-4 w-4"/></Button>
                            <Input 
                                type="number" 
                                className="h-8 w-16 text-center" 
                                value={quantity} 
                                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)} 
                            />
                            <Button size="icon" variant="outline" className="h-8 w-8" onClick={() => handleQuantityChange(1)}><Plus className="h-4 w-4"/></Button>
                        </div>
                    </div>
                    <Button onClick={handleRecordScrap}>Record Scrap</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

