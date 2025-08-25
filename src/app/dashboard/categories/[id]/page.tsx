"use client"
import DashboardLayout from '@/components/DashboardLayout'
import React, { useState } from 'react'
import { getCategoryById } from '@/lib/categories/api';
import { Category } from '@/lib/categories/types';

export default function CategoryDetails({params}: {params: {id: string}}) {
     const [category, setCategory] = useState<Category | null>(null);
     const {id} = params;
     console.log(id);

     async function action(id: string) {
          let res = await getCategoryById(id);
          if (res) {
               console.log(res);
               setCategory(res);
          }
     }
     action(id);
  return (
       <div className='min-h-screen bg-white text-slate-900'>
             <DashboardLayout>
              <div className='p-10'>
                      <h2 className='text-2xl font-bold text-slate-700'>Category Details</h2>
                      <p className='text-slate-700'>Title: {category?.title}</p>
                      <p className='text-slate-700'>Description: {category?.description}</p>
              </div>
             </DashboardLayout>
       </div>
  )
}
