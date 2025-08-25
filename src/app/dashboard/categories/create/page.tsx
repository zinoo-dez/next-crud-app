"use client"
import React, { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { createCategory } from '@/lib/categories/action'

export default function CategoryCreate() {

    async function action(formData: FormData) {
        let title = formData.get('title') as string;
        let description = formData.get('description') as string;
        try {
            const result = await createCategory({ title, description });
            if (result.success) {
                window.location.href = '/dashboard/categories';
            } else {
                console.error('Failed to create category:', result.error);
                alert(`Failed to create category: ${result.error}`);
            }
        } catch (error) {
            console.error('Error creating category:', error);
            alert('Error creating category. Please check your connection.');
        }
    }

    return (

        <DashboardLayout>
            <h2 className='text-2xl font-bold text-slate-700'>Create Category</h2>
            <div className='flex justify-end mb-5'>
                <button className='bg-blue-500 text-white p-2 rounded'>
                    <Link href='/dashboard/categories'>Back to Categories</Link>
                </button>
            </div>
            <form action={action} className='p-10'>
                <div className='mb-5'>
                    <label className='block text-sm font-medium text-slate-700'>Title</label>
                    <input type="text" placeholder='Title' name="title" id="title" className='mt-1 p-2 border border-gray-300 text-slate-700 rounded w-full placeholder:text-slate-900' />
                </div>
                <div className='mb-5'>
                    <label className='block text-sm font-medium text-slate-700'>Description</label>
                    <textarea name="description" placeholder='Description' id="description" className='mt-1 p-2 border border-gray-300 text-slate-700 rounded w-full placeholder:text-slate-900' />
                </div>
                <button type="submit" className='bg-blue-500 text-white p-2 rounded'>Create Category</button>
            </form>
        </DashboardLayout>

    )
}
