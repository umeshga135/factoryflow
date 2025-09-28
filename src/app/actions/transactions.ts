
'use server';

import { firestore } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import type { MaterialTransaction } from '@/lib/types';
import { revalidatePath } from 'next/cache';

export async function saveTransaction(transactionData: Omit<MaterialTransaction, 'id'>) {
    if (!transactionData.item || transactionData.quantity === undefined) {
        throw new Error('Item and quantity are required.');
    }

    try {
        const dataToSave = {
            ...transactionData,
            transactionDate: new Date(), // Use server timestamp for accuracy
            // Ensure numeric fields are numbers, not strings from the form
            refLine: transactionData.refLine ? Number(transactionData.refLine) : 0,
            refRelease: transactionData.refRelease ? Number(transactionData.refRelease) : 0,
        };
        
        const transactionsCollection = collection(firestore, 'material_transactions');
        await addDoc(transactionsCollection, dataToSave);
        
        revalidatePath('/material-transactions');

    } catch (error) {
        console.error('Error saving transaction:', error);
        throw new Error('Could not save transaction.');
    }
}
