
'use server';

import { firestore } from '@/lib/firebase';
import { collection, doc, setDoc, addDoc, deleteDoc } from 'firebase/firestore';
import type { Machine } from '@/lib/types';
import { revalidatePath } from 'next/cache';

export async function saveMachine(machineData: Omit<Machine, 'id' | 'sensors' | 'oee' | 'image' | 'hmiParameters'>, id?: string) {
    if (!machineData.name) {
        throw new Error('Machine name is required.');
    }

    try {
        const fullMachineData: Omit<Machine, 'id'> = {
            ...machineData,
            oee: { availability: 0.9, performance: 0.9, quality: 0.9, overall: 0.73 },
            sensors: [],
            image: `https://picsum.photos/seed/${machineData.name.replace(/\s/g, '-')}/600/400`,
            hmiParameters: { speed: 0, temperature: 0, pressure: 0 }
        };

        if (id) {
            const machineRef = doc(firestore, 'machines', id);
            await setDoc(machineRef, fullMachineData, { merge: true });
        } else {
            const machinesCollection = collection(firestore, 'machines');
            await addDoc(machinesCollection, fullMachineData);
        }
        revalidatePath('/machines');
        revalidatePath('/dashboard');
    } catch (error) {
        console.error('Error saving machine:', error);
        throw new Error('Could not save machine.');
    }
}

export async function deleteMachine(id: string) {
    try {
        const machineRef = doc(firestore, 'machines', id);
        await deleteDoc(machineRef);
        revalidatePath('/machines');
        revalidatePath('/dashboard');
    } catch (error) {
        console.error('Error deleting machine:', error);
        throw new Error('Could not delete machine.');
    }
}

export async function deleteAlert(id: string) {
    try {
        const alertRef = doc(firestore, 'alerts', id);
        await deleteDoc(alertRef);
        revalidatePath('/dashboard');
    } catch (error) {
        console.error('Error deleting alert:', error);
        throw new Error('Could not delete alert.');
    }
}
