'use server';

import { Category } from "./types";

export async function createCategory(category: Omit<Category, 'id'>) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(category),
        });
        const data = await res.json();
        if (res.ok) {
            return { success: true, data };
        } else {
            return { success: false, error: data.message || 'Failed to create category' };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while creating the category' };
    }
}

export async function updateCategory(id: string, category: Omit<Category, 'id'>) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(category),
        });

        if (res.ok) {
            const data = await res.json();
            return { success: true, data };
        } else {
            const errorData = await res.json().catch(() => ({ message: 'Failed to update category' }));
            return { success: false, error: errorData.message || `Failed to update category: ${res.status}` };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while updating the category' };
    }
}

export async function deleteCategory(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories/${id}`, {
            method: "DELETE",
        });

        if (res.ok) {
            return { success: true, message: 'Category deleted successfully' };
        } else {
            const errorData = await res.json().catch(() => ({ message:"Failed to delete category"}));
            return { success: false, error: errorData.message || `Failed to delete category: ${res.status}` };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while deleting the category' };
    }
}