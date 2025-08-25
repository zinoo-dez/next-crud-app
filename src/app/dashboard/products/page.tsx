"use client"
import DashboardLayout from '@/components/DashboardLayout'
import React, { useEffect, useState } from 'react'
import { getProducts } from '@/lib/products/api';
import { Product } from '@/lib/products/types';
import Link from 'next/link';
import ProductDropDownAction from '@/components/ProductDrop-down-action';
import ExportButton from '@/components/ExportButton';

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return (
      <div className='min-h-screen bg-white text-slate-900'>
        <DashboardLayout>
          <h2 className='text-2xl font-bold'>Products</h2>
          <div className='flex justify-center items-center h-64'>
            <div className='text-lg'>Loading products...</div>
          </div>
        </DashboardLayout>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-white text-slate-900'>
      <DashboardLayout>
        <h2 className='text-2xl font-bold'>Products</h2>
        <div className='flex justify-between items-center mb-5'>
          <div className='flex space-x-2'>
            <ExportButton
              data={products}
              filename="products"
              type="csv"
              className="bg-green-500 text-white hover:bg-green-600"
            />
            <ExportButton
              data={products}
              filename="products"
              type="json"
              className="bg-purple-500 text-white hover:bg-purple-600"
            />
          </div>
          <button className='bg-blue-500 text-white p-2 rounded'>
            <Link href='/dashboard/products/create'>Add Product</Link>
          </button>
        </div>
        <div className='overflow-x-auto'>
          <table className='min-w-full border-collapse border border-gray-500'>
            <thead>
              <tr className='text-center border-b bg-amber-100'>
                <th className='px-4 py-2'>ID</th>
                <th className='px-4 py-2'>Name</th>
                <th className='px-4 py-2'>Description</th>
                <th className='px-4 py-2'>Price</th>
                <th className='px-4 py-2'>Category</th>
                <th className='px-4 py-2'>Stock</th>
                <th className='px-4 py-2'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product: Product) => (
                <tr key={product.id} className='text-center border-b bg-slate-100'>
                  <td className='px-4 py-2'>{product.id}</td>
                  <td className='px-4 py-2'>{product.name}</td>
                  <td className='px-4 py-2'>{product.description}</td>
                  <td className='px-4 py-2'>${product.price}</td>
                  <td className='px-4 py-2'>{product.category}</td>
                  <td className='px-4 py-2'>{product.stock}</td>
                  <td className='px-4 py-2'>
                    <ProductDropDownAction id={product.id.toString()} />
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
