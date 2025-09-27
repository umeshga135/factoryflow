
'use server';

import { firestore } from '@/lib/firebase';
import { collection, doc, setDoc, addDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import type { InventoryItem } from '@/lib/types';
import { revalidatePath } from 'next/cache';

export async function saveInventoryItem(itemData: Omit<InventoryItem, 'id' | 'lastUpdated' | 'imageUrl'>, id?: string) {
    if (!itemData.name || !itemData.sku) {
        throw new Error('Item name and SKU are required.');
    }

    try {
        const dataToSave = {
            ...itemData,
            lastUpdated: serverTimestamp(),
            imageUrl: `https://picsum.photos/seed/inv-${itemData.sku}/600/400`,
        };

        if (id) {
            const itemRef = doc(firestore, 'inventory', id);
            await setDoc(itemRef, dataToSave, { merge: true });
        } else {
            const inventoryCollection = collection(firestore, 'inventory');
            await addDoc(inventoryCollection, dataToSave);
        }
        revalidatePath('/inventory');
    } catch (error) {
        console.error('Error saving inventory item:', error);
        throw new Error('Could not save inventory item.');
    }
}

export async function deleteInventoryItem(id: string) {
    try {
        const itemRef = doc(firestore, 'inventory', id);
        await deleteDoc(itemRef);
        revalidatePath('/inventory');
    } catch (error) {
        console.error('Error deleting inventory item:', error);
        throw new Error('Could not delete inventory item.');
    }
}
