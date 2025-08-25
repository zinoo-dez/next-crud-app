'use server';

import { User } from "./types";

export async function createUser(user: Omit<User, 'id' | 'created_at' | 'updated_at'>) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
        });

        const data = await res.json();

        if (res.ok) {
            return { success: true, data };
        } else {
            return { success: false, error: data.message || 'Failed to create user' };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while creating the user' };
    }
}

export async function updateUser(id: string, user: Partial<User>) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(user),
        });

        if (res.ok) {
            const data = await res.json();
            return { success: true, data };
        } else {
            const errorData = await res.json().catch(() => ({}));
            return { success: false, error: errorData.message || `Failed to update user: ${res.status}` };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while updating the user' };
    }
}

export async function deleteUser(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${id}`, {
            method: "DELETE",
        });

        if (res.ok) {
            return { success: true, message: 'User deleted successfully' };
        } else {
            const errorData = await res.json().catch(() => ({}));
            return { success: false, error: errorData.message || `Failed to delete user: ${res.status}` };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while deleting the user' };
    }
}
