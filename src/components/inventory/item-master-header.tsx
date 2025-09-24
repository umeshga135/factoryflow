
'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function ItemMasterHeader() {
    return (
        <div className="flex items-start justify-between">
            <div className="grid gap-2 w-1/3">
                <div className="flex items-center gap-2">
                    <Label htmlFor="item-id" className="w-16">Item:</Label>
                    <Input id="item-id" defaultValue="ELE-ACT-01" className="bg-muted" />
                </div>
                <div className="flex items-center gap-2">
                    <Label htmlFor="item-desc" className="w-16">Desc2:</Label>
                    <Input id="item-desc" defaultValue="VERTICAL ACTUATOR" />
                </div>
                 <div className="flex items-center gap-2">
                    <div className="w-16"></div>
                    <Input id="item-desc2" />
                </div>
            </div>
            <div className="text-center">
                <p className="text-muted-foreground">No Logo</p>
            </div>
            <Button variant="ghost" size="icon">
                <MoreHorizontal />
            </Button>
        </div>
    )
}
