"use client"
import React, { useEffect, useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { getOrderById } from '@/lib/orders/api'
import { Order } from '@/lib/orders/types'

export default function OrderDetails({ params }: { params: { id: string } }) {
    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const data = await getOrderById(params.id);
                setOrder(data);
            } catch (error) {
                console.error('Error fetching order:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();
    }, [params.id]);

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Order Details</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg'>Loading order...</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    if (!order) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Order Details</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg text-red-600'>Order not found</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'processing':
                return 'bg-blue-100 text-blue-800';
            case 'shipped':
                return 'bg-purple-100 text-purple-800';
            case 'delivered':
                return 'bg-green-100 text-green-800';
            case 'cancelled':
                return 'bg-red-100 text-red-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getPaymentStatusColor = (status: string) => {
        switch (status) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800';
            case 'paid':
                return 'bg-green-100 text-green-800';
            case 'failed':
                return 'bg-red-100 text-red-800';
            case 'refunded':
                return 'bg-orange-100 text-orange-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className='min-h-screen bg-white text-slate-900'>
            <DashboardLayout>
                <div className='flex justify-between items-center mb-6'>
                    <h2 className='text-2xl font-bold'>Order Details</h2>
                    <div className='flex gap-3'>
                        <Link
                            href={`/dashboard/orders/${order.id}/edit`}
                            className='bg-blue-500 text-white p-2 px-4 rounded hover:bg-blue-600'
                        >
                            Edit Order
                        </Link>
                        <Link
                            href='/dashboard/orders'
                            className='bg-gray-500 text-white p-2 px-4 rounded hover:bg-gray-600'
                        >
                            Back to Orders
                        </Link>
                    </div>
                </div>

                <div className='bg-white rounded-lg shadow-lg p-8 max-w-6xl'>
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                        {/* Main Content */}
                        <div className='lg:col-span-2 space-y-6'>
                            {/* Order Header */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <div className='flex justify-between items-start mb-4'>
                                    <div>
                                        <h1 className='text-2xl font-bold text-gray-900'>{order.order_number}</h1>
                                        <p className='text-gray-600'>Order ID: {order.id}</p>
                                    </div>
                                    <div className='text-right'>
                                        <div className='text-sm text-gray-600'>Created</div>
                                        <div className='font-semibold'>{new Date(order.created_at).toLocaleDateString()}</div>
                                    </div>
                                </div>

                                <div className='grid grid-cols-2 gap-4'>
                                    <div>
                                        <span className='text-sm font-medium text-gray-600'>Order Status:</span>
                                        <div className='mt-1'>
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                            </span>
                                        </div>
                                    </div>
                                    <div>
                                        <span className='text-sm font-medium text-gray-600'>Payment Status:</span>
                                        <div className='mt-1'>
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getPaymentStatusColor(order.payment_status)}`}>
                                                {order.payment_status.charAt(0).toUpperCase() + order.payment_status.slice(1)}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Customer Information */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Customer Information</h3>
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                    <div>
                                        <span className='text-sm font-medium text-gray-600'>Customer ID:</span>
                                        <div className='text-gray-900'>{order.customer_id || 'N/A'}</div>
                                    </div>
                                    <div>
                                        <span className='text-sm font-medium text-gray-600'>Name:</span>
                                        <div className='text-gray-900 font-semibold'>{order.customer_name}</div>
                                    </div>
                                    <div>
                                        <span className='text-sm font-medium text-gray-600'>Email:</span>
                                        <div className='text-gray-900'>{order.customer_email}</div>
                                    </div>
                                    {order.customer_phone && (
                                        <div>
                                            <span className='text-sm font-medium text-gray-600'>Phone:</span>
                                            <div className='text-gray-900'>{order.customer_phone}</div>
                                        </div>
                                    )}
                                </div>
                                {order.customer_address && (
                                    <div className='mt-4'>
                                        <span className='text-sm font-medium text-gray-600'>Address:</span>
                                        <div className='text-gray-900 mt-1'>{order.customer_address}</div>
                                    </div>
                                )}
                            </div>

                            {/* Order Items */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Order Items</h3>
                                <div className='overflow-x-auto'>
                                    <table className='min-w-full border-collapse border border-gray-300'>
                                        <thead>
                                            <tr className='bg-gray-100'>
                                                <th className='border border-gray-300 px-4 py-2 text-left'>Product</th>
                                                <th className='border border-gray-300 px-4 py-2 text-center'>Quantity</th>
                                                <th className='border border-gray-300 px-4 py-2 text-right'>Unit Price</th>
                                                <th className='border border-gray-300 px-4 py-2 text-right'>Total</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {order.items.map((item, index) => (
                                                <tr key={index} className='bg-white'>
                                                    <td className='border border-gray-300 px-4 py-2'>
                                                        <div>
                                                            <div className='font-semibold'>{item.product_name}</div>
                                                            <div className='text-sm text-gray-600'>ID: {item.product_id}</div>
                                                        </div>
                                                    </td>
                                                    <td className='border border-gray-300 px-4 py-2 text-center'>{item.quantity}</td>
                                                    <td className='border border-gray-300 px-4 py-2 text-right'>${item.unit_price.toFixed(2)}</td>
                                                    <td className='border border-gray-300 px-4 py-2 text-right font-semibold'>${item.total_price.toFixed(2)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* Order Notes */}
                            {order.notes && (
                                <div className='bg-gray-50 rounded-lg p-6'>
                                    <h3 className='text-lg font-semibold text-gray-700 mb-4'>Order Notes</h3>
                                    <p className='text-gray-700'>{order.notes}</p>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className='space-y-6'>
                            {/* Order Summary */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Order Summary</h3>
                                <div className='space-y-3'>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-600'>Subtotal:</span>
                                        <span className='font-semibold'>${order.subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-600'>Tax Amount:</span>
                                        <span className='font-semibold'>${order.tax_amount.toFixed(2)}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-600'>Shipping Amount:</span>
                                        <span className='font-semibold'>${order.shipping_amount.toFixed(2)}</span>
                                    </div>
                                    <div className='border-t pt-3'>
                                        <div className='flex justify-between text-lg font-bold text-blue-600'>
                                            <span>Total:</span>
                                            <span>${order.total_amount.toFixed(2)}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Shipping & Payment */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Shipping & Payment</h3>
                                <div className='space-y-3'>
                                    {order.payment_method && (
                                        <div>
                                            <span className='text-sm font-medium text-gray-600'>Payment Method:</span>
                                            <div className='text-gray-900'>{order.payment_method}</div>
                                        </div>
                                    )}
                                    {order.shipping_method && (
                                        <div>
                                            <span className='text-sm font-medium text-gray-600'>Shipping Method:</span>
                                            <div className='text-gray-900'>{order.shipping_method}</div>
                                        </div>
                                    )}
                                    {order.tracking_number && (
                                        <div>
                                            <span className='text-sm font-medium text-gray-600'>Tracking Number:</span>
                                            <div className='text-gray-900 font-mono'>{order.tracking_number}</div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Order Information */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Order Information</h3>
                                <div className='space-y-3 text-sm'>
                                    <div>
                                        <span className='text-gray-600'>Order ID:</span>
                                        <div className='font-mono text-gray-900'>{order.id}</div>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Order Number:</span>
                                        <div className='font-mono text-gray-900'>{order.order_number}</div>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Created:</span>
                                        <div className='text-gray-900'>{new Date(order.created_at).toLocaleDateString()}</div>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Updated:</span>
                                        <div className='text-gray-900'>{new Date(order.updated_at).toLocaleDateString()}</div>
                                    </div>
                                    {order.shipped_at && (
                                        <div>
                                            <span className='text-gray-600'>Shipped:</span>
                                            <div className='text-gray-900'>{new Date(order.shipped_at).toLocaleDateString()}</div>
                                        </div>
                                    )}
                                    {order.delivered_at && (
                                        <div>
                                            <span className='text-gray-600'>Delivered:</span>
                                            <div className='text-gray-900'>{new Date(order.delivered_at).toLocaleDateString()}</div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Quick Actions</h3>
                                <div className='space-y-3'>
                                    <Link
                                        href={`/dashboard/orders/${order.id}/edit`}
                                        className='block w-full bg-blue-500 text-white text-center py-2 px-4 rounded hover:bg-blue-600 transition-colors'
                                    >
                                        Edit Order
                                    </Link>
                                    <button
                                        className='block w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors'
                                        onClick={() => {
                                            if (confirm('Are you sure you want to delete this order?')) {
                                                // Handle delete
                                                console.log('Delete order:', order.id);
                                            }
                                        }}
                                    >
                                        Delete Order
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className='mt-8 pt-6 border-t border-gray-200 flex gap-4'>
                        <Link
                            href={`/dashboard/orders/${order.id}/edit`}
                            className='bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors'
                        >
                            Edit Order
                        </Link>
                        <Link
                            href='/dashboard/orders'
                            className='bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors'
                        >
                            Back to Orders
                        </Link>
                    </div>
                </div>
            </DashboardLayout>
        </div>
    )
}
