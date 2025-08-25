"use client"
import React, { useState } from 'react'
import Link from 'next/link'
import { deleteProduct } from '@/lib/products/action';

export default function ProductDropDownAction({ id }: { id: string }) {
     const [open, setOpen] = useState(false);

     const handleDelete = async () => {
          if (confirm('Are you sure you want to delete this product?')) {
               try {
                    const result = await deleteProduct(id);
                    if (result.success) {
                         alert('Product deleted successfully!');
                         // Force a hard refresh to show updated data
                         window.location.reload();
                    } else {
                         alert(`Failed to delete product: ${result.error}`);
                    }
               } catch (error) {
                    console.error('Error deleting product:', error);
                    alert('Error deleting product. Please try again.');
               }
          }
     };

     const actions = [
          {
               label: "Details",
               href: `/dashboard/products/${id}`,
               onClick: undefined
          },
          {
               label: "Edit",
               href: `/dashboard/products/${id}/edit`,
               onClick: undefined
          },
          {
               label: "Delete",
               href: "#",
               onClick: handleDelete
          },
     ];

     return (
          <div className="relative">
               <button onClick={() => setOpen(!open)} className="bg-yellow-400 text-white p-2 px-4 rounded">...</button>
               {open && (
                    <ul className="absolute z-10 bg-white border border-gray-300 rounded shadow w-40 right-0">
                         {actions.map((action) => (
                              <li key={action.label} className="p-2 hover:bg-gray-200 cursor-pointer">
                                   {action.onClick ? (
                                        <button
                                             onClick={action.onClick}
                                             className="w-full text-left text-red-600 hover:text-red-800"
                                        >
                                             {action.label}
                                        </button>
                                   ) : (
                                        <Link href={action.href}>{action.label}</Link>
                                   )}
                              </li>
                         ))}
                    </ul>
               )}
          </div>
     )
}
