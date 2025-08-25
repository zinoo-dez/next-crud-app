'use server';
import { Product } from "./types"
export async function createProduct(product: Omit<Product, 'id'>) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(product),
        });

        const data = await res.json();
        console.log('API Response data created product:', data.product);

        if (res.ok) {
            return { success: true, data };
        } else {
            return { success: false, error: data.message || 'Failed to create product' };
        }
    } catch (error) {
        return { success: false, error: 'An error occurred while creating the product' };
    }
}

export async function updateProduct(id: string, product: Omit<Product, 'id'>) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(product),
        });

        if (res.ok) {
            const data = await res.json();
            console.log('API Response data updated product:', data.product);
            return { success: true, data };
        } else {
            const errorData = await res.json().catch(() => ({}));
            console.log('API Response data updated product error:', errorData);
            return { success: false, error: errorData.message || `Failed to update product: ${res.status}` };
        }
    } catch (error) {
        console.log('API Response data updated product error:', error);
        return { success: false, error: 'An error occurred while updating the product' };
    }
}

export async function deleteProduct(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
            method: "DELETE",
        });

        if (res.ok) {
            const data = await res.json();
            console.log('API Response data deleted product:', data.product);
            return { success: true, message: 'Product deleted successfully' };
        } else {
            const errorData = await res.json().catch(() => ({}));
            console.log('API Response data deleted product error:', errorData);
            return { success: false, error: errorData.message || `Failed to delete product: ${res.status}` };
        }
    } catch (error) {
        console.log('API Response data deleted product error:', error);
        return { success: false, error: 'An error occurred while deleting the product' };
    }
}
