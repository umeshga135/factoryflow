
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';

const actions = [
    { label: 'Item/Warehouse', variant: 'default', href: '/inventory/item-warehouse' },
    { label: 'Stock Loc', variant: 'default', href: '/inventory/stock-location' },
    { label: 'Item Costs', variant: 'default', href: '/inventory/item-costs' },
    { label: 'Pricing', variant: 'default', href: '/inventory/pricing' },
    { label: 'Lot Definition', variant: 'default' },
    { label: 'S/N Definition', variant: 'secondary' },
    { label: 'Item Availability', variant: 'secondary' },
    { label: 'Time Phased', variant: 'secondary' },
    { label: 'Material Transactions', variant: 'default', href: '/inventory/material-transactions' },
    { label: 'Engineering Workbench', variant: 'default' },
    { label: 'Engineering Board', variant: 'secondary' },
    { label: 'Current Operations', variant: 'default' },
    { label: 'Current Materials', variant: 'default' },
    { label: 'Pieces', variant: 'secondary' },
    { label: 'Customer Contracts', variant: 'default' },
    { label: 'Vendor Contracts', variant: 'default' },
    { label: 'Item Manufacturers', variant: 'default' },
    { label: 'Item Content', variant: 'secondary' },
    { label: 'Material Use Up Report', variant: 'default' },
    { label: 'Copy Items', variant: 'destructive' },
    { label: 'Process Manufacturing', variant: 'destructive' },
    { label: 'Purchase Contracts', variant: 'destructive' },
] as const;


export function ItemMasterActions() {
    return (
        <div className="space-y-2">
            {actions.map(action => {
                const button = (
                    <Button 
                        key={action.label} 
                        className="w-full justify-start"
                        variant={
                            action.variant === 'default' ? 'default' :
                            action.variant === 'secondary' ? 'secondary' : 'outline'
                        }
                        style={
                            action.variant === 'destructive' ? { 
                                backgroundColor: 'hsl(var(--muted))', 
                                color: 'hsl(var(--foreground))',
                                border: '1px solid hsl(var(--border))'
                            } : {}
                        }
                    >
                        {action.label}
                    </Button>
                );

                if (action.href) {
                    return <Link href={action.href} key={action.label}>{button}</Link>
                }
                
                return button;
            })}
        </div>
    )
}
