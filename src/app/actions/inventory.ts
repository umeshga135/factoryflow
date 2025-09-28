




'use server';

import { firestore } from '@/lib/firebase';
import { collection, doc, setDoc, addDoc, deleteDoc, serverTimestamp, getDoc, getDocs, query, where, or } from 'firebase/firestore';
import type { InventoryItem, BomItem, Process } from '@/lib/types';
import { revalidatePath } from 'next/cache';

export async function saveInventoryItem(itemData: Omit<InventoryItem, 'id' | 'lastUpdated' | 'imageUrl' >, id?: string) {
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
        revalidatePath('/inventory/components');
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
        revalidatePath('/inventory/components');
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

export async function searchInventoryItems(searchTerm: string): Promise<any[]> {
  try {
    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    // Search inventory items
    const inventoryRef = collection(firestore, 'inventory');
    const inventorySnapshot = await getDocs(inventoryRef);
    const items = inventorySnapshot.docs.map(doc => ({
      id: `component-${doc.id}`,
      originalId: doc.id,
      ...doc.data(),
      lastUpdated: (doc.data().lastUpdated as any).toDate(),
      type: 'Component',
    } as InventoryItem & { type: string, originalId: string }));

    const filteredItems = items.filter(item => 
        (item.name && item.name.toLowerCase().includes(lowerCaseSearchTerm)) || 
        (item.sku && item.sku.toLowerCase().includes(lowerCaseSearchTerm))
    );

    // Search processes
    const processesRef = collection(firestore, 'processes');
    const processesSnapshot = await getDocs(processesRef);
    const processes = processesSnapshot.docs.map(doc => ({
      id: `process-${doc.id}`,
      originalId: doc.id,
      ...doc.data(),
      lastUpdated: (doc.data().lastUpdated as any).toDate(),
      type: 'Process',
      sku: doc.data().processId // Use processId as sku for processes for consistency
    } as Process & { type: string, sku: string, originalId: string }));
    
    const filteredProcesses = processes.filter(proc =>
        (proc.name && proc.name.toLowerCase().includes(lowerCaseSearchTerm))
    );

    return [...filteredItems, ...filteredProcesses];
    
  } catch (error) {
    console.error('Error searching inventory items and processes:', error);
    throw new Error('Could not perform search.');
  }
}

export async function saveProcess(processData: Omit<Process, 'id' | 'lastUpdated'>, id?: string) {
    if (!processData.name) {
        throw new Error('Process name is required.');
    }

    try {
        const dataToSave = {
            ...processData,
            lastUpdated: serverTimestamp(),
        };

        if (id) {
            const processRef = doc(firestore, 'processes', id);
            await setDoc(processRef, dataToSave, { merge: true });
        } else {
            const processesCollection = collection(firestore, 'processes');
            await addDoc(processesCollection, dataToSave);
        }
        revalidatePath('/inventory/processes');
    } catch (error) {
        console.error('Error saving process:', error);
        throw new Error('Could not save process.');
    }
}

export async function deleteProcess(id: string) {
    try {
        const processRef = doc(firestore, 'processes', id);
        await deleteDoc(processRef);
        revalidatePath('/inventory/processes');
    } catch (error) {
        console.error('Error deleting process:', error);
        throw new Error('Could not delete process.');
    }
}

    