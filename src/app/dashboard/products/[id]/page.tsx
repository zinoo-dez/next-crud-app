"use client"
import React, { useEffect, useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { getProductById } from '@/lib/products/api'
import { Product } from '@/lib/products/types'

export default function ProductDetails({ params }: { params: { id: string } }) {
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const data = await getProductById(params.id);
                setProduct(data);
            } catch (error) {
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [params.id]);

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Product Details</h2>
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
                    <h2 className='text-2xl font-bold'>Product Details</h2>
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
                <div className='flex justify-between items-center mb-6'>
                    <h2 className='text-2xl font-bold'>Product Details</h2>
                    <div className='flex gap-3'>
                        <Link
                            href={`/dashboard/products/${product.id}/edit`}
                            className='bg-blue-500 text-white p-2 px-4 rounded hover:bg-blue-600'
                        >
                            Edit Product
                        </Link>
                        <Link
                            href='/dashboard/products'
                            className='bg-gray-500 text-white p-2 px-4 rounded hover:bg-gray-600'
                        >
                            Back to Products
                        </Link>
                    </div>
                </div>

                <div className='bg-white rounded-lg shadow-lg p-8 max-w-4xl'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                        {/* Product Image Section */}
                        <div className='space-y-4'>
                            <h3 className='text-lg font-semibold text-gray-700'>Product Image</h3>
                            <div className='bg-gray-100 rounded-lg p-8 flex items-center justify-center min-h-64'>
                                {product.image ? (
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className='max-w-full max-h-64 object-contain rounded'
                                    />
                                ) : (
                                    <div className='text-gray-400 text-center'>
                                        <svg className='mx-auto h-24 w-24 text-gray-300' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' />
                                        </svg>
                                        <p className='mt-2'>No image available</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Product Information Section */}
                        <div className='space-y-6'>
                            <div>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Product Information</h3>
                                <div className='space-y-4'>
                                    <div>
                                        <label className='block text-sm font-medium text-gray-500'>Product Name</label>
                                        <p className='mt-1 text-lg font-semibold text-gray-900'>{product.name}</p>
                                    </div>

                                    <div>
                                        <label className='block text-sm font-medium text-gray-500'>Description</label>
                                        <p className='mt-1 text-gray-700 leading-relaxed'>{product.description}</p>
                                    </div>

                                    <div className='grid grid-cols-2 gap-4'>
                                        <div>
                                            <label className='block text-sm font-medium text-gray-500'>Price</label>
                                            <p className='mt-1 text-2xl font-bold text-green-600'>${product.price}</p>
                                        </div>
                                        <div>
                                            <label className='block text-sm font-medium text-gray-500'>Stock</label>
                                            <p className={`mt-1 text-lg font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                                                {product.stock > 0 ? `${product.stock} units` : 'Out of stock'}
                                            </p>
                                        </div>
                                    </div>

                                    <div>
                                        <label className='block text-sm font-medium text-gray-500'>Category</label>
                                        <span className='mt-1 inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full'>
                                            {product.category}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Additional Details */}
                            <div className='pt-6 border-t border-gray-200'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Additional Details</h3>
                                <div className='grid grid-cols-2 gap-4 text-sm'>
                                    <div>
                                        <label className='block text-sm font-medium text-gray-500'>Product ID</label>
                                        <p className='mt-1 text-gray-700 font-mono'>{product.id}</p>
                                    </div>
                                    {product.createdAt && (
                                        <div>
                                            <label className='block text-sm font-medium text-gray-500'>Created At</label>
                                            <p className='mt-1 text-gray-700'>
                                                {new Date(product.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    )}
                                    {product.updatedAt && (
                                        <div>
                                            <label className='block text-sm font-medium text-gray-500'>Last Updated</label>
                                            <p className='mt-1 text-gray-700'>
                                                {new Date(product.updatedAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className='mt-8 pt-6 border-t border-gray-200 flex gap-4'>
                        <Link
                            href={`/dashboard/products/${product.id}/edit`}
                            className='bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors'
                        >
                            Edit Product
                        </Link>
                        <Link
                            href='/dashboard/products'
                            className='bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors'
                        >
                            Back to Products
                        </Link>
                    </div>
                </div>
            </DashboardLayout>
        </div>
    )
}
