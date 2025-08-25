"use client"
import React from 'react'
import Link from 'next/link'
import { deleteCategory } from '@/lib/categories/action';

export default function DropDownAction({ id }: { id: string }) {
     const [open, setOpen] = React.useState(false);

     const handleDelete = async () => {
          if (confirm('Are you sure you want to delete this category?')) {
               try {
                    const result = await deleteCategory(id);
                    if (result.success) {
                         alert('Category deleted successfully!');
                         // Force a hard refresh to show updated data
                         window.location.reload();
                    } else {
                         alert(`Failed to delete category: ${result.error}`);
                    }
               } catch (error) {
                    console.error('Error deleting category:', error);
                    alert('Error deleting category. Please try again.');
               }
          }
     };

     const actions = [
          {
               label: "Details",
               href: `/dashboard/categories/${id}`,
               onClick: undefined
          },
          {
               label: "Edit",
               href: `/dashboard/categories/${id}/edit`,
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
