import { redirect } from 'next/navigation';

// This is a catch-all for the old static route.
// We redirect to the main inventory page.
// All item master views are now under /inventory/item-master/[id]
export default function OldItemMasterPage() {
    redirect('/inventory');
}
