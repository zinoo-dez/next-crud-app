"use client"
import React, { useEffect, useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getProductById } from '@/lib/products/api'
import { updateProduct } from '@/lib/products/action'
import { Product } from '@/lib/products/types'

export default function ProductEdit({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: 0,
        category: '',
        stock: 0
    });

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProductById(params.id);
                if (data) {
                    setProduct(data);
                    setFormData({
                        name: data.name,
                        description: data.description,
                        price: data.price,
                        category: data.category,
                        stock: data.stock
                    });
                }
            } catch (error) {
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [params.id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const result = await updateProduct(params.id, formData);

            if (result.success) {
                alert('Product updated successfully!');
                // Force a hard refresh when redirecting to show updated data
                window.location.href = '/dashboard/products';
            } else {
                alert(`Failed to update product: ${result.error}`);
            }
        } catch (error) {
            console.error('Error updating product:', error);
            alert('Error updating product. Please check your connection.');
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' ? parseFloat(value) || 0 : name === 'stock' ? parseInt(value) || 0 : value
        }));
    };

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Edit Product</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg'>Loading product...</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    if (!product) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Edit Product</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg text-red-600'>Product not found</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-white text-slate-900'>
            <DashboardLayout>
                <h2 className='text-2xl font-bold'>Edit Product</h2>
                <div className='flex justify-end mb-5'>
                    <button className='bg-blue-500 text-white p-2 rounded'>
                        <Link href='/dashboard/products'>Back to Products</Link>
                    </button>
                </div>
                <form onSubmit={handleSubmit} className='p-10'>
                    <div className='mb-5'>
                        <label htmlFor="name" className='block text-sm font-medium text-slate-700'>Product Name</label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className='mt-1 p-2 border border-gray-300 rounded w-full'
                            required
                        />
                    </div>
                    <div className='mb-5'>
                        <label htmlFor="description" className='block text-sm font-medium text-slate-700'>Description</label>
                        <textarea
                            name="description"
                            id="description"
                            value={formData.description}
                            onChange={handleInputChange}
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
                                value={formData.price}
                                onChange={handleInputChange}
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
                                value={formData.category}
                                onChange={handleInputChange}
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
                                value={formData.stock}
                                onChange={handleInputChange}
                                min="0"
                                className='mt-1 p-2 border border-gray-300 rounded w-full'
                                required
                            />
                        </div>
                    </div>
                    <button type="submit" className='bg-green-500 text-white p-2 rounded hover:bg-green-600'>
                        Update Product
                    </button>
                </form>
            </DashboardLayout>
        </div>
    )
}
