"use client"
import React, { useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function CategoryCreate() {

    const router = useRouter();

    async function action(formData: FormData) {
        let title = formData.get('title') as string;
        let description = formData.get('description') as string;

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ title, description }),
            });

            if (res.ok) {
                // Force a hard refresh when redirecting to show updated data
                window.location.href = '/dashboard/categories';
            } else {
                console.error('Failed to create category');
                alert('Failed to create category. Please try again.');
            }
        } catch (error) {
            console.error('Error creating category:', error);
            alert('Error creating category. Please check your connection.');
        }
    }

    return (

        <DashboardLayout>
            <h2 className='text-2xl font-bold'>Create Category</h2>
            <div className='flex justify-end mb-5'>
                <button className='bg-blue-500 text-white p-2 rounded'>
                    <Link href='/dashboard/categories'>Back to Categories</Link>
                </button>
            </div>
            <form action={action} className='p-10'>
                <div className='mb-5'>
                    <label htmlFor="title" className='block text-sm font-medium text-slate-700'>Title</label>
                    <input type="text" name="title" id="title" className='mt-1 p-2 border border-gray-300 rounded w-full' />
                </div>
                <div className='mb-5'>
                    <label htmlFor="description" className='block text-sm font-medium text-slate-700'>Description</label>
                    <textarea name="description" id="description" className='mt-1 p-2 border border-gray-300 rounded w-full' />
                </div>
                <button type="submit" className='bg-blue-500 text-white p-2 rounded'>Create Category</button>
            </form>
        </DashboardLayout>

    )
}
