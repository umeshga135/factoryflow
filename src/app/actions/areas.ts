
'use server';

import { firestore } from '@/lib/firebase';
import { collection, addDoc, doc, setDoc } from 'firebase/firestore';
import type { AreaWorkcenter } from '@/lib/types';
import { mixerWorkcenterData } from '@/lib/workcenter-data';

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

export async function saveWorkcenter(workcenterData: Omit<AreaWorkcenter, 'id' | 'areaId'>, areaId: string) {
    if (!workcenterData || !workcenterData.workcenter) {
        throw new Error('Workcenter data is required.');
    }

    try {
        const workcenterId = workcenterData.workcenter.trim().toLowerCase().replace(/\s+/g, '-');
        
        // Save to 'workcenters' collection
        const workcenterRef = doc(firestore, 'workcenters', workcenterId);
        const dataToSave = {
            ...workcenterData,
            areaId: areaId,
            timeLoaded: new Date(),
            calcCompleteTime: new Date(),
        };
        await setDoc(workcenterRef, dataToSave);

        // Also create a default entry in 'workcenter_operations'
        const workcenterOpsRef = doc(firestore, 'workcenter_operations', workcenterId);
        await setDoc(workcenterOpsRef, mixerWorkcenterData); // Use mixer data as a template

        return { id: workcenterId };

    } catch (error) {
        console.error('Error saving workcenter to Firestore:', error);
        throw new Error('Could not save workcenter.');
    }
}
