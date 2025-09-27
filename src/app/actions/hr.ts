
'use server';

import { firestore } from '@/lib/firebase';
import { collection, doc, setDoc, addDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import type { Employee } from '@/lib/types';
import { revalidatePath } from 'next/cache';

export async function saveEmployee(employeeData: Omit<Employee, 'id'>, id?: string) {
    if (!employeeData.name) {
        throw new Error('Employee name is required.');
    }

    try {
        if (id) {
            const employeeRef = doc(firestore, 'employees', id);
            await setDoc(employeeRef, employeeData, { merge: true });
        } else {
            const employeesCollection = collection(firestore, 'employees');
            await addDoc(employeesCollection, employeeData);
        }
        revalidatePath('/human-capital');
    } catch (error) {
        console.error('Error saving employee:', error);
        throw new Error('Could not save employee.');
    }
}

export async function deleteEmployee(id: string) {
    try {
        const employeeRef = doc(firestore, 'employees', id);
        await deleteDoc(employeeRef);
        revalidatePath('/human-capital');
    } catch (error) {
        console.error('Error deleting employee:', error);
        throw new Error('Could not delete employee.');
    }
}
