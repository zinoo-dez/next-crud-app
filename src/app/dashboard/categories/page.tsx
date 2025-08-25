"use client"
import DashboardLayout from '@/components/DashboardLayout'
import React, { useEffect, useState } from 'react'
import { getCategories } from '@/lib/categories/api';
import { Category } from '@/lib/categories/types';
import Link from 'next/link';
import DropDownAction from '@/components/Drop-down-action';

export default function Categories() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const data = await getCategories();
                setCategories(data);
            } catch (error) {
                console.error('Error fetching categories:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Categories</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg'>Loading categories...</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-white text-slate-900'>
            <DashboardLayout>
                <h2 className='text-2xl font-bold'>Categories</h2>
                <div className='flex justify-end mb-5'>
                    <button className='bg-blue-500 text-white p-2 rounded'>
                        <Link href='/dashboard/categories/create'>Add Category</Link>
                    </button>
                </div>
                <div className='overflow-x-auto'>
                    <table className='min-w-full border-collapse border border-gray-500'>
                        <thead>
                            <tr className='text-center border-b bg-amber-100'>
                                <th className='px-4 py-2'>ID</th>
                                <th className='px-4 py-2'>Title</th>
                                <th className='px-4 py-2'>Description</th>
                                <th className='px-4 py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.map((category: Category) => (
                                <tr key={category.id} className='text-center border-b bg-slate-100'>
                                    <td className='px-4 py-2'>{category.id}</td>
                                    <td className='px-4 py-2'>{category.title}</td>
                                    <td className='px-4 py-2'>{category.description}</td>
                                    <td className='px-4 py-2'>
                                        <DropDownAction id={category.id.toString()} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </DashboardLayout>
        </div>
    )
}
