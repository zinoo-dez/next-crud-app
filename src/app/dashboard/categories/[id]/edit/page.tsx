"use client"
import React, { useEffect, useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { getCategoryById } from '@/lib/categories/api'
import { updateCategory } from '@/lib/categories/action'
import { Category } from '@/lib/categories/types'

export default function CategoryEdit({ params }: { params: { id: string } }) {
    const [category, setCategory] = useState<Category | null>(null);
    const [loading, setLoading] = useState(true);
    const [formData, setFormData] = useState({
        title: '',
        description: ''
    });
// get old data
    useEffect(() => {
        const fetchCategory = async () => {
            try {
                const data = await getCategoryById(params.id);
                if (data) {
                    setCategory(data);
                    setFormData({
                        title: data.title,// assign old data to form
                        description: data.description// assign old data to form
                    });
                }
            } catch (error) {
                console.error('Error fetching category:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCategory();
    }, [params.id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault(); // prevent default form submission action
        try {
            const result = await updateCategory(params.id, formData);
            if (result.success) {
                alert('Category updated successfully!');
                // Force a hard refresh when redirecting to show updated data
                window.location.href = '/dashboard/categories';
            } else {
                alert(`Failed to update category: ${result.error}`);
            }
        } catch (error) {
            console.error('Error updating category:', error);
            alert('Error updating category. Please check your connection.');
        }
    };
// input value change
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,// spread old data
            [name]: value// update specific field
        }));
    };

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Edit Category</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg'>Loading category...</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }
    if (!category) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Edit Category</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg text-red-600'>Category not found</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-white text-slate-900'>
            <DashboardLayout>
                <h2 className='text-2xl font-bold'>Edit Category</h2>
                <div className='flex justify-end mb-5'>
                    <button className='bg-blue-500 text-white p-2 rounded'>
                        <Link href='/dashboard/categories'>Back to Categories</Link>
                    </button>
                </div>
                <form onSubmit={handleSubmit} className='p-10'>
                    <div className='mb-5'>
                        <label  className='block text-sm font-medium text-slate-700'>Title</label>
                        <input
                            type="text"
                            name="title"
                            id="title"
                            value={formData.title}
                            onChange={handleInputChange}
                            className='mt-1 p-2 border border-gray-300 rounded w-full'
                            required
                        />
                    </div>
                    <div className='mb-5'>
                        <label className='block text-sm font-medium text-slate-700'>Description</label>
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
                    <button type="submit" className='bg-green-500 text-white p-2 rounded hover:bg-green-600'>
                        Update Category
                    </button>
                </form>
            </DashboardLayout>
        </div>
    )
}
