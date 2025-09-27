
'use server';

import { firestore } from '@/lib/firebase';
import { collection, addDoc, doc, setDoc } from 'firebase/firestore';

export async function saveArea(areaName: string) {
  if (!areaName) {
    throw new Error('Area name is required.');
  }

  try {
    const areaId = areaName.trim().toLowerCase().replace(/\s+/g, '-');
    const areaRef = doc(firestore, 'areas', areaId);
    await setDoc(areaRef, { name: areaName.trim() });
    return { id: areaId };
  } catch (error) {
    console.error('Error saving area to Firestore:', error);
    throw new Error('Could not save area.');
  }
}
