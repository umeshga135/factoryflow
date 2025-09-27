
'use server';

import { firestore } from '@/lib/firebase';
import { collection, doc, setDoc, addDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import type { Invoice, InvoiceType } from '@/lib/types';
import { revalidatePath } from 'next/cache';

export async function saveInvoice(invoiceData: Omit<Invoice, 'id' | 'type'>, type: InvoiceType, id?: string) {
    if (!invoiceData.partyName) {
        throw new Error('Party name is required.');
    }

    try {
        const dataToSave = {
            ...invoiceData,
            type,
        };

        if (id) {
            const invoiceRef = doc(firestore, 'invoices', id);
            await setDoc(invoiceRef, dataToSave, { merge: true });
        } else {
            const invoicesCollection = collection(firestore, 'invoices');
            await addDoc(invoicesCollection, dataToSave);
        }
        revalidatePath('/accounting/payable');
        revalidatePath('/accounting/receivable');
    } catch (error) {
        console.error('Error saving invoice:', error);
        throw new Error('Could not save invoice.');
    }
}

export async function deleteInvoice(id: string) {
    try {
        const invoiceRef = doc(firestore, 'invoices', id);
        await deleteDoc(invoiceRef);
        revalidatePath('/accounting/payable');
        revalidatePath('/accounting/receivable');
    } catch (error) {
        console.error('Error deleting invoice:', error);
        throw new Error('Could not delete invoice.');
    }
}
