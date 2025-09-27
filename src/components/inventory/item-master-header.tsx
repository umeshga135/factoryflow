

'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MoreHorizontal, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import type { ItemMaster } from '@/lib/types';

export function ItemMasterHeader({ item }: { item: ItemMaster }) {
    return (
        <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
                 <Link href="/inventory" passHref>
                    <Button variant="outline" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div className="grid gap-2 w-full">
                    <div className="flex items-center gap-2">
                        <Label htmlFor="item-id" className="w-16">Item:</Label>
                        <Input id="item-id" value={item.sku} readOnly className="bg-muted" />
                    </div>
                    <div className="flex items-center gap-2">
                        <Label htmlFor="item-desc" className="w-16">Desc2:</Label>
                        <Input id="item-desc" value={item.name} readOnly />
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-16"></div>
                        <Input id="item-desc2" />
                    </div>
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
