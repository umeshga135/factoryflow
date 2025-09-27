
'use server';

import { firestore } from '@/lib/firebase';
import { collection, doc, setDoc, addDoc, deleteDoc } from 'firebase/firestore';
import type { SalesOrder } from '@/lib/types';
import { revalidatePath } from 'next/cache';

export async function saveSalesOrder(orderData: Omit<SalesOrder, 'id'>, id?: string) {
    if (!orderData.customerName) {
        throw new Error('Customer name is required.');
    }

    try {
        if (id) {
            const orderRef = doc(firestore, 'sales_orders', id);
            await setDoc(orderRef, orderData, { merge: true });
        } else {
            const ordersCollection = collection(firestore, 'sales_orders');
            await addDoc(ordersCollection, orderData);
        }
        revalidatePath('/sales');
    } catch (error) {
        console.error('Error saving sales order:', error);
        throw new Error('Could not save sales order.');
    }
}

export async function deleteSalesOrder(id: string) {
    try {
        const orderRef = doc(firestore, 'sales_orders', id);
        await deleteDoc(orderRef);
        revalidatePath('/sales');
    } catch (error) {
        console.error('Error deleting sales order:', error);
        throw new Error('Could not delete sales order.');
    }
}
