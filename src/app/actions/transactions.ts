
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
        };
        
        const transactionsCollection = collection(firestore, 'material_transactions');
        await addDoc(transactionsCollection, dataToSave);
        
        revalidatePath('/material-transactions');

    } catch (error) {
        console.error('Error saving transaction:', error);
        throw new Error('Could not save transaction.');
    }
}
