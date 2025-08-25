'use server';

import { Order } from "./types";

export async function createOrder(order: Omit<Order, 'id' | 'created_at' | 'updated_at'>) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(order),
        });

        const data = await res.json();

        if (res.ok) {
            return { success: true, data };
        } else {
            return { success: false, error: data.message || 'Failed to create order' };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while creating the order' };
    }
}

export async function updateOrder(id: string, order: Partial<Order>) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(order),
        });

        if (res.ok) {
            const data = await res.json();
            return { success: true, data };
        } else {
            const errorData = await res.json().catch(() => ({}));
            return { success: false, error: errorData.message || `Failed to update order: ${res.status}` };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while updating the order' };
    }
}

export async function deleteOrder(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${id}`, {
            method: "DELETE",
        });

        if (res.ok) {
            return { success: true, message: 'Order deleted successfully' };
        } else {
            const errorData = await res.json().catch(() => ({}));
            return { success: false, error: errorData.message || `Failed to delete order: ${res.status}` };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while deleting the order' };
    }
}
