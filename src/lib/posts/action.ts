'use server';

import { Post } from "./types";

export async function createPost(post: Omit<Post, 'id'>) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(post),
        });

        const data = await res.json();

        if (res.ok) {
            return { success: true, data };
        } else {
            return { success: false, error: data.message || 'Failed to create post' };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while creating the post' };
    }
}

export async function updatePost(id: string, post: Partial<Post>) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(post),
        });

        if (res.ok) {
            const data = await res.json();
            return { success: true, data };
        } else {
            const errorData = await res.json().catch(() => ({}));
            return { success: false, error: errorData.message || `Failed to update post: ${res.status}` };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while updating the post' };
    }
}

export async function deletePost(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`, {
            method: "DELETE",
        });

        if (res.ok) {
            return { success: true, message: 'Post deleted successfully' };
        } else {
            const errorData = await res.json().catch(() => ({}));
            return { success: false, error: errorData.message || `Failed to delete post: ${res.status}` };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while deleting the post' };
    }
}
