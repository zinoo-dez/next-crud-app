"use client"
import Link from "next/link"
export default function Sidebar() {
     return (
          <div className="w-64 h-screen border-r border-gray-300 bg-slate-100 text-slate-700">
               <ul className="flex flex-col gap-2 p-2">
                    <li className="py-2"><Link href="/dashboard">Dashboard</Link></li>
                    <li className="py-2"><Link href="/dashboard/users">Users</Link></li>
                    <li className="py-2"><Link href="/dashboard/categories">Categories</Link></li>
                    <li className="py-2"><Link href="/dashboard/products">Products</Link></li>
                    <li className="py-2"><Link href="/dashboard/orders">Orders</Link></li>
               </ul>
          </div>
     )
}