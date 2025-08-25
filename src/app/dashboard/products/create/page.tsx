"use client"
import React, { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createProduct } from '@/lib/products/action'

export default function ProductCreate() {

    const router = useRouter();
    
    async function action(formData: FormData) {
        let name = formData.get('name') as string;
        let description = formData.get('description') as string;
        let price = parseFloat(formData.get('price') as string);
        let category = formData.get('category') as string;
        let stock = parseInt(formData.get('stock') as string);

        try {
            const result = await createProduct({ 
                name, 
                description, 
                price, 
                category, 
                stock 
            });
            
            if (result.success) {
                // Force a hard refresh when redirecting to show updated data
                window.location.href = '/dashboard/products';
            } else {
                console.error('Failed to create product:', result.error);
                alert(`Failed to create product: ${result.error}`);
            }
        } catch (error) {
            console.error('Error creating product:', error);
            alert('Error creating product. Please check your connection.');
        }
    }

    return (

        <DashboardLayout>
            <h2 className='text-2xl font-bold'>Create Product</h2>
            <div className='flex justify-end mb-5'>
                <button className='bg-blue-500 text-white p-2 rounded'>
                    <Link href='/dashboard/products'>Back to Products</Link>
                </button>
            </div>
            <form action={action} className='p-10'>
                <div className='mb-5'>
                    <label htmlFor="name" className='block text-sm font-medium text-slate-700'>Product Name</label>
                    <input 
                        type="text" 
                        name="name" 
                        id="name" 
                        className='mt-1 p-2 border border-gray-300 rounded w-full' 
                        required
                    />
                </div>
                <div className='mb-5'>
                    <label htmlFor="description" className='block text-sm font-medium text-slate-700'>Description</label>
                    <textarea 
                        name="description" 
                        id="description" 
                        className='mt-1 p-2 border border-gray-300 rounded w-full' 
                        rows={4}
                        required
                    />
                </div>
                <div className='grid grid-cols-3 gap-4 mb-5'>
                    <div>
                        <label htmlFor="price" className='block text-sm font-medium text-slate-700'>Price ($)</label>
                        <input 
                            type="number" 
                            name="price" 
                            id="price" 
                            step="0.01"
                            min="0"
                            className='mt-1 p-2 border border-gray-300 rounded w-full' 
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="category" className='block text-sm font-medium text-slate-700'>Category</label>
                        <input 
                            type="text" 
                            name="category" 
                            id="category" 
                            className='mt-1 p-2 border border-gray-300 rounded w-full' 
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="stock" className='block text-sm font-medium text-slate-700'>Stock</label>
                        <input 
                            type="number" 
                            name="stock" 
                            id="stock" 
                            min="0"
                            className='mt-1 p-2 border border-gray-300 rounded w-full' 
                            required
                        />
                    </div>
                </div>
                <button type="submit" className='bg-blue-500 text-white p-2 rounded hover:bg-blue-600'>
                    Create Product
                </button>
            </form>
        </DashboardLayout>

    )
}
