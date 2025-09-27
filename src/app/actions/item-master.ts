'use server'

import { firestore } from '@/lib/firebase'
import type { ItemMaster } from '@/lib/types'
import {
  doc,
  setDoc,
  deleteDoc,
  Timestamp,
  getDoc,
  addDoc,
  collection,
} from 'firebase/firestore'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

function convertTimestamps(obj: any): any {
  // Firestore Timestamps are not serializable, so we convert them to Date objects
  if (obj instanceof Timestamp) {
    return obj.toDate()
  }
  if (Array.isArray(obj)) {
    return obj.map(convertTimestamps)
  }
  // This recursively walks the object to convert any nested Timestamps
  if (obj !== null && typeof obj === 'object') {
    return Object.keys(obj).reduce((acc, key) => {
      acc[key] = convertTimestamps(obj[key])
      return acc
    }, {} as { [key: string]: any })
  }
  return obj
}

export async function getItemMaster(id: string): Promise<ItemMaster | null> {
  try {
    if (id === 'new') {
        const { itemMasterData } = await import('@/lib/inventory-item-master-data');
        // Create a deep copy to avoid modifying the original object
        const newItem: ItemMaster = JSON.parse(JSON.stringify(itemMasterData));
        
        // Clear out identifying fields for a new item
        newItem.id = 'new';
        newItem.sku = '';
        newItem.name = 'New Item';
        newItem.description = '';
        newItem.imageUrl = 'https://placehold.co/600x400/EFEFEF/333333?text=New+Item';

        return newItem;
    }

    const itemDoc = await getDoc(doc(firestore, 'inventory', id))
    if (!itemDoc.exists()) {
      return null
    }

    const itemData = itemDoc.data() as ItemMaster

    return convertTimestamps(itemData) as ItemMaster
  } catch (e) {
    console.error('Error fetching item master data:', e)
    return null
  }
}

export async function saveItemMaster(itemId: string, data: ItemMaster) {
  try {
    // Remove id from data payload as it's the document key
    const { id, ...dataToSave } = data;

    if (itemId === 'new') {
        const inventoryCollection = collection(firestore, 'inventory');
        const newDocRef = await addDoc(inventoryCollection, dataToSave);
        revalidatePath('/inventory');
        redirect(`/inventory/item-master/${newDocRef.id}`);
    } else {
        const itemRef = doc(firestore, 'inventory', itemId);
        await setDoc(itemRef, dataToSave, { merge: true });
        revalidatePath(`/inventory/item-master/${itemId}`);
        revalidatePath('/inventory');
    }
    
    return { success: true };
  } catch (error) {
    console.error('Error saving item master:', error)
    return { success: false, error: 'Failed to save item master.' }
  }
}

export async function deleteItemMaster(itemId: string) {
    try {
        if (itemId === 'new') {
             throw new Error("Cannot delete a new item.");
        }
        const itemRef = doc(firestore, 'inventory', itemId);
        await deleteDoc(itemRef);

        revalidatePath('/inventory');
        
    } catch (error) {
        console.error('Error deleting item master:', error);
        return { success: false, error: 'Failed to delete item master.' };
    }
    redirect('/inventory');
}
