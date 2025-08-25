"use client"
import DashboardLayout from '@/components/DashboardLayout'
import React, { useEffect, useState } from 'react'
import { getOrders } from '@/lib/orders/api';
import { Order } from '@/lib/orders/types';
import Link from 'next/link';
import OrderDropDownAction from '@/components/OrderDrop-down-action';

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getOrders();
        setOrders(data);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'paid': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className='min-h-screen bg-white text-slate-900'>
        <DashboardLayout>
          <h2 className='text-2xl font-bold'>Orders</h2>
          <div className='flex justify-center items-center h-64'>
            <div className='text-lg'>Loading orders...</div>
          </div>
        </DashboardLayout>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-white text-slate-900'>
      <DashboardLayout>
        <h2 className='text-2xl font-bold'>Orders</h2>
        <div className='flex justify-end mb-5'>
          <button className='bg-blue-500 text-white p-2 rounded'>
            <Link href='/dashboard/orders/create'>Add Order</Link>
          </button>
        </div>
        <div className='overflow-x-auto'>
          <table className='min-w-full border-collapse border border-gray-500'>
            <thead>
              <tr className='text-center border-b bg-amber-100'>
                <th className='px-4 py-2'>Order #</th>
                <th className='px-4 py-2'>Customer</th>
                <th className='px-4 py-2'>Items</th>
                <th className='px-4 py-2'>Total</th>
                <th className='px-4 py-2'>Status</th>
                <th className='px-4 py-2'>Payment</th>
                <th className='px-4 py-2'>Date</th>
                <th className='px-4 py-2'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order: Order) => (
                <tr key={order.id} className='text-center border-b bg-slate-100'>
                  <td className='px-4 py-2'>
                    <div className='font-mono text-sm font-semibold'>{order.order_number}</div>
                    <div className='text-xs text-gray-500'>ID: {order.id}</div>
                  </td>
                  <td className='px-4 py-2 text-left'>
                    <div>
                      <div className='font-semibold'>{order.customer_name}</div>
                      <div className='text-sm text-gray-600'>{order.customer_email}</div>
                      {order.customer_phone && (
                        <div className='text-xs text-gray-500'>{order.customer_phone}</div>
                      )}
                    </div>
                  </td>
                  <td className='px-4 py-2 text-left'>
                    <div className='text-sm'>
                      {order.items.length} item(s)
                      <div className='text-xs text-gray-600 mt-1'>
                        {order.items.slice(0, 2).map(item => item.product_name).join(', ')}
                        {order.items.length > 2 && '...'}
                      </div>
                    </div>
                  </td>
                  <td className='px-4 py-2'>
                    <div className='font-semibold text-green-600'>${order.total_amount}</div>
                    <div className='text-xs text-gray-500'>
                      Sub: ${order.subtotal}
                    </div>
                  </td>
                  <td className='px-4 py-2'>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className='px-4 py-2'>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(order.payment_status)}`}>
                      {order.payment_status}
                    </span>
                    {order.payment_method && (
                      <div className='text-xs text-gray-500 mt-1'>{order.payment_method}</div>
                    )}
                  </td>
                  <td className='px-4 py-2 text-xs'>
                    <div>{new Date(order.created_at).toLocaleDateString()}</div>
                    <div className='text-gray-500'>{new Date(order.created_at).toLocaleTimeString()}</div>
                  </td>
                  <td className='px-4 py-2'>
                    <OrderDropDownAction id={order.id} />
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
