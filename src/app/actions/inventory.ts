
'use server';

import { firestore } from '@/lib/firebase';
import { collection, doc, setDoc, addDoc, deleteDoc, serverTimestamp, getDoc, getDocs, query, where, or } from 'firebase/firestore';
import type { InventoryItem, BomItem } from '@/lib/types';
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

export async function getAllBoms(): Promise<BomItem[]> {
    try {
        const bomsSnapshot = await getDocs(collection(firestore, 'boms'));
        if (bomsSnapshot.empty) {
            console.log('No BOMs found.');
            return [];
        }
        return bomsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as BomItem));
    } catch (error) {
        console.error('Error fetching all BOMs:', error);
        throw new Error('Could not fetch Bills of Materials.');
    }
}

export async function getBomForItem(itemId: string): Promise<BomItem | null> {
  try {
    const bomDoc = await getDoc(doc(firestore, 'boms', itemId));
    if (!bomDoc.exists()) {
      console.log(`No BOM found for item: ${itemId}`);
      return null;
    }
    return bomDoc.data() as BomItem;
  } catch (error) {
    console.error('Error fetching BOM for item:', error);
    throw new Error('Could not fetch Bill of Materials.');
  }
}

export async function saveBom(itemId: string, bomData: BomItem): Promise<void> {
    try {
        const bomDocRef = doc(firestore, 'boms', itemId);
        await setDoc(bomDocRef, bomData, { merge: true });
        revalidatePath(`/inventory/bill-of-materials`);
        revalidatePath(`/inventory/bill-of-materials/${itemId}`);
    } catch (error) {
        console.error('Error saving BOM:', error);
        throw new Error('Could not save Bill of Materials.');
    }
}

export async function deleteBomComponent(itemId: string, componentId: string): Promise<void> {
    try {
        const bomDocRef = doc(firestore, 'boms', itemId);
        const bomDoc = await getDoc(bomDocRef);
        if (!bomDoc.exists()) {
            throw new Error('BOM not found.');
        }

        const bomData = bomDoc.data() as BomItem;

        const removeComponent = (components: BomItem[]): BomItem[] => {
            return components.filter(c => c.id !== componentId).map(c => {
                if (c.children) {
                    c.children = removeComponent(c.children);
                }
                return c;
            });
        };

        if (bomData.children) {
            bomData.children = removeComponent(bomData.children);
        }

        await setDoc(bomDocRef, bomData);
        revalidatePath(`/inventory/bill-of-materials`);
        revalidatePath(`/inventory/bill-of-materials/${itemId}`);
    } catch (error) {
        console.error('Error deleting BOM component:', error);
        throw new Error('Could not delete BOM component.');
    }
}

export async function searchInventoryItems(searchTerm: string): Promise<InventoryItem[]> {
  try {
    const inventoryRef = collection(firestore, 'inventory');
    const q = query(
      inventoryRef,
      or(
        where('name', '>=', searchTerm),
        where('name', '<=', searchTerm + '\uf8ff'),
        where('sku', '>=', searchTerm),
        where('sku', '<=', searchTerm + '\uf8ff')
      )
    );
    
    const querySnapshot = await getDocs(q);
    const items = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      lastUpdated: (doc.data().lastUpdated as any).toDate(),
    } as InventoryItem));

    // Client-side filtering as Firestore doesn't support complex text search well
    const lowerCaseSearchTerm = searchTerm.toLowerCase();
    return items.filter(item => 
        item.name.toLowerCase().includes(lowerCaseSearchTerm) || 
        item.sku.toLowerCase().includes(lowerCaseSearchTerm)
    );
    
  } catch (error) {
    console.error('Error searching inventory items:', error);
    throw new Error('Could not search inventory items.');
  }
}
