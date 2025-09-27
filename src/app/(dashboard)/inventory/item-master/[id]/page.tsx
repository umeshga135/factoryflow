
import { redirect } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import { getItemMaster } from '@/app/actions/item-master';
import { ItemMasterClientPage } from './client-page';


export default async function ItemMasterPage({ params }: { params: { id: string } }) {
    const itemData = await getItemMaster(params.id);

    if (!itemData) {
        return redirect('/inventory');
    }

    return <ItemMasterClientPage item={itemData} />;
}
