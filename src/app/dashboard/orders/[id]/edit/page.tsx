"use client"
import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { getOrderById } from '@/lib/orders/api'
import { updateOrder } from '@/lib/orders/action'
import { getProducts } from '@/lib/products/api'
import { Product } from '@/lib/products/types'
import { Order } from '@/lib/orders/types'

interface OrderItem {
    product_id: string;
    product_name: string;
    quantity: number;
    unit_price: number;
    total_price: number;
}

export default function OrderEdit({ params }: { params: { id: string } }) {
    const [order, setOrder] = useState<Order | null>(null);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
    const [formData, setFormData] = useState({
        order_number: '',
        customer_id: '',
        customer_name: '',
        customer_email: '',
        customer_phone: '',
        customer_address: '',
        subtotal: 0,
        tax_amount: 0,
        shipping_amount: 0,
        total_amount: 0,
        status: 'pending' as 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled',
        payment_status: 'pending' as 'pending' | 'paid' | 'failed' | 'refunded',
        payment_method: '',
        shipping_method: '',
        tracking_number: '',
        notes: ''
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [orderData, productsData] = await Promise.all([
                    getOrderById(params.id),
                    getProducts()
                ]);

                if (orderData) {
                    setOrder(orderData);
                    setOrderItems(orderData.items);
                    setFormData({
                        order_number: orderData.order_number,
                        customer_id: orderData.customer_id || '',
                        customer_name: orderData.customer_name,
                        customer_email: orderData.customer_email,
                        customer_phone: orderData.customer_phone || '',
                        customer_address: orderData.customer_address || '',
                        subtotal: orderData.subtotal,
                        tax_amount: orderData.tax_amount,
                        shipping_amount: orderData.shipping_amount,
                        total_amount: orderData.total_amount,
                        status: orderData.status,
                        payment_status: orderData.payment_status,
                        payment_method: orderData.payment_method || '',
                        shipping_method: orderData.shipping_method || '',
                        tracking_number: orderData.tracking_number || '',
                        notes: orderData.notes || ''
                    });
                }

                setProducts(productsData);
            } catch (error) {
                console.error('Error fetching data:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [params.id]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;

        if (type === 'number') {
            const numValue = parseFloat(value) || 0;
            setFormData(prev => ({
                ...prev,
                [name]: numValue
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }

        // Auto-calculate totals when relevant fields change
        if (['subtotal', 'tax_amount', 'shipping_amount'].includes(name)) {
            calculateTotal();
        }
    };

    const calculateTotal = () => {
        const total = formData.subtotal + formData.tax_amount + formData.shipping_amount;
        setFormData(prev => ({
            ...prev,
            total_amount: total
        }));
    };

    const addOrderItem = () => {
        const product = prompt('Enter product name:');
        if (product && product.trim()) {
            const foundProduct = products.find(p =>
                p.name.toLowerCase().includes(product.toLowerCase())
            );

            if (foundProduct) {
                const quantity = prompt('Enter quantity:');
                const qty = parseInt(quantity || '1');

                if (qty > 0) {
                    const newItem: OrderItem = {
                        product_id: foundProduct.id,
                        product_name: foundProduct.name,
                        quantity: qty,
                        unit_price: foundProduct.price,
                        total_price: foundProduct.price * qty
                    };

                    setOrderItems(prev => [...prev, newItem]);
                    updateSubtotal([...orderItems, newItem]);
                }
            } else {
                alert('Product not found. Please enter a valid product name.');
            }
        }
    };

    const removeOrderItem = (index: number) => {
        const newItems = orderItems.filter((_, i) => i !== index);
        setOrderItems(newItems);
        updateSubtotal(newItems);
    };

    const updateSubtotal = (items: OrderItem[]) => {
        const subtotal = items.reduce((sum, item) => sum + item.total_price, 0);
        setFormData(prev => ({
            ...prev,
            subtotal
        }));
        calculateTotal();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            if (orderItems.length === 0) {
                alert('Please add at least one order item.');
                setSaving(false);
                return;
            }

            const orderData = {
                ...formData,
                items: orderItems
            };

            const result = await updateOrder(params.id, orderData);

            if (result.success) {
                alert('Order updated successfully!');
                window.location.href = '/dashboard/orders';
            } else {
                alert(`Failed to update order: ${result.error}`);
            }
        } catch (error) {
            console.error('Error updating order:', error);
            alert('Error updating order. Please check your connection.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Edit Order</h2>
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
                    <h2 className='text-2xl font-bold'>Edit Order</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg text-red-600'>Order not found</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-white text-slate-900'>
            <DashboardLayout>
                <h2 className='text-2xl font-bold'>Edit Order</h2>
                <div className='flex justify-end mb-5'>
                    <button className='bg-blue-500 text-white p-2 rounded'>
                        <Link href='/dashboard/orders'>Back to Orders</Link>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className='p-10 max-w-6xl'>
                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
                        {/* Left Column - Customer Information */}
                        <div className='space-y-6'>
                            <h3 className='text-lg font-semibold text-gray-700 border-b pb-2'>Customer Information</h3>

                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <label htmlFor="order_number" className='block text-sm font-medium text-slate-700'>Order Number</label>
                                    <input
                                        type="text"
                                        name="order_number"
                                        id="order_number"
                                        value={formData.order_number}
                                        onChange={handleInputChange}
                                        className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                        required
                                        placeholder="Order number"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="customer_id" className='block text-sm font-medium text-slate-700'>Customer ID</label>
                                    <input
                                        type="text"
                                        name="customer_id"
                                        id="customer_id"
                                        value={formData.customer_id}
                                        onChange={handleInputChange}
                                        className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                        placeholder="CUST-001"
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="customer_name" className='block text-sm font-medium text-slate-700'>Customer Name *</label>
                                <input
                                    type="text"
                                    name="customer_name"
                                    id="customer_name"
                                    value={formData.customer_name}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    required
                                    placeholder="Enter customer name"
                                />
                            </div>

                            <div>
                                <label htmlFor="customer_email" className='block text-sm font-medium text-slate-700'>Customer Email *</label>
                                <input
                                    type="email"
                                    name="customer_email"
                                    id="customer_email"
                                    value={formData.customer_email}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    required
                                    placeholder="customer@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="customer_phone" className='block text-sm font-medium text-slate-700'>Customer Phone</label>
                                <input
                                    type="tel"
                                    name="customer_phone"
                                    id="customer_phone"
                                    value={formData.customer_phone}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    placeholder="+1234567890"
                                />
                            </div>

                            <div>
                                <label htmlFor="customer_address" className='block text-sm font-medium text-slate-700'>Customer Address</label>
                                <textarea
                                    name="customer_address"
                                    id="customer_address"
                                    value={formData.customer_address}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    rows={3}
                                    placeholder="Enter customer address"
                                />
                            </div>
                        </div>

                        {/* Right Column - Order Details */}
                        <div className='space-y-6'>
                            <h3 className='text-lg font-semibold text-gray-700 border-b pb-2'>Order Details</h3>

                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <label htmlFor="status" className='block text-sm font-medium text-slate-700'>Order Status *</label>
                                    <select
                                        name="status"
                                        id="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                        required
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="processing">Processing</option>
                                        <option value="shipped">Shipped</option>
                                        <option value="delivered">Delivered</option>
                                        <option value="cancelled">Cancelled</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="payment_status" className='block text-sm font-medium text-slate-700'>Payment Status *</label>
                                    <select
                                        name="payment_status"
                                        id="payment_status"
                                        value={formData.payment_status}
                                        onChange={handleInputChange}
                                        className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                        required
                                    >
                                        <option value="pending">Pending</option>
                                        <option value="paid">Paid</option>
                                        <option value="failed">Failed</option>
                                        <option value="refunded">Refunded</option>
                                    </select>
                                </div>
                            </div>

                            <div className='grid grid-cols-2 gap-4'>
                                <div>
                                    <label htmlFor="payment_method" className='block text-sm font-medium text-slate-700'>Payment Method</label>
                                    <input
                                        type="text"
                                        name="payment_method"
                                        id="payment_method"
                                        value={formData.payment_method}
                                        onChange={handleInputChange}
                                        className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                        placeholder="Credit Card, PayPal, etc."
                                    />
                                </div>

                                <div>
                                    <label htmlFor="shipping_method" className='block text-sm font-medium text-slate-700'>Shipping Method</label>
                                    <input
                                        type="text"
                                        name="shipping_method"
                                        id="shipping_method"
                                        value={formData.shipping_method}
                                        onChange={handleInputChange}
                                        className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                        placeholder="Standard, Express, etc."
                                    />
                                </div>
                            </div>

                            <div>
                                <label htmlFor="tracking_number" className='block text-sm font-medium text-slate-700'>Tracking Number</label>
                                <input
                                    type="text"
                                    name="tracking_number"
                                    id="tracking_number"
                                    value={formData.tracking_number}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    placeholder="Enter tracking number"
                                />
                            </div>

                            <div>
                                <label htmlFor="notes" className='block text-sm font-medium text-slate-700'>Order Notes</label>
                                <textarea
                                    name="notes"
                                    id="notes"
                                    value={formData.notes}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    rows={3}
                                    placeholder="Any special instructions or notes"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Order Items Section */}
                    <div className='mt-8 space-y-4'>
                        <div className='flex justify-between items-center'>
                            <h3 className='text-lg font-semibold text-gray-700'>Order Items</h3>
                            <button
                                type="button"
                                onClick={addOrderItem}
                                className='px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600'
                            >
                                + Add Item
                            </button>
                        </div>

                        {orderItems.length > 0 ? (
                            <div className='overflow-x-auto'>
                                <table className='min-w-full border-collapse border border-gray-300'>
                                    <thead>
                                        <tr className='bg-gray-50'>
                                            <th className='border border-gray-300 px-4 py-2 text-left'>Product</th>
                                            <th className='border border-gray-300 px-4 py-2 text-center'>Quantity</th>
                                            <th className='border border-gray-300 px-4 py-2 text-right'>Unit Price</th>
                                            <th className='border border-gray-300 px-4 py-2 text-right'>Total</th>
                                            <th className='border border-gray-300 px-4 py-2 text-center'>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {orderItems.map((item, index) => (
                                            <tr key={index} className='bg-white'>
                                                <td className='border border-gray-300 px-4 py-2'>{item.product_name}</td>
                                                <td className='border border-gray-300 px-4 py-2 text-center'>{item.quantity}</td>
                                                <td className='border border-gray-300 px-4 py-2 text-right'>${item.unit_price.toFixed(2)}</td>
                                                <td className='border border-gray-300 px-4 py-2 text-right'>${item.total_price.toFixed(2)}</td>
                                                <td className='border border-gray-300 px-4 py-2 text-center'>
                                                    <button
                                                        type="button"
                                                        onClick={() => removeOrderItem(index)}
                                                        className='text-red-600 hover:text-red-800'
                                                    >
                                                        Remove
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className='text-center py-8 text-gray-500 border-2 border-dashed border-gray-300 rounded-lg'>
                                No order items added yet. Click "Add Item" to start.
                            </div>
                        )}
                    </div>

                    {/* Order Summary */}
                    <div className='mt-8 bg-gray-50 rounded-lg p-6'>
                        <h3 className='text-lg font-semibold text-gray-700 mb-4'>Order Summary</h3>
                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                            <div className='space-y-3'>
                                <div className='flex justify-between'>
                                    <span className='text-gray-600'>Subtotal:</span>
                                    <span className='font-semibold'>${formData.subtotal.toFixed(2)}</span>
                                </div>
                                <div className='flex justify-between'>
                                    <span className='text-gray-600'>Tax Amount:</span>
                                    <input
                                        type="number"
                                        name="tax_amount"
                                        value={formData.tax_amount}
                                        onChange={handleInputChange}
                                        className='w-24 p-2 border border-gray-300 rounded text-right'
                                        step="0.01"
                                        min="0"
                                    />
                                </div>
                                <div className='flex justify-between'>
                                    <span className='text-gray-600'>Shipping Amount:</span>
                                    <input
                                        type="number"
                                        name="shipping_amount"
                                        value={formData.shipping_amount}
                                        onChange={handleInputChange}
                                        className='w-24 p-2 border border-gray-300 rounded text-right'
                                        step="0.01"
                                        min="0"
                                    />
                                </div>
                            </div>
                            <div className='text-right'>
                                <div className='text-2xl font-bold text-blue-600'>
                                    Total: ${formData.total_amount.toFixed(2)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='mt-8 pt-6 border-t border-gray-200 flex gap-4'>
                        <button
                            type="submit"
                            disabled={saving || orderItems.length === 0}
                            className='bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            {saving ? 'Updating Order...' : 'Update Order'}
                        </button>
                        <Link
                            href={`/dashboard/orders/${order.id}`}
                            className='bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600 transition-colors'
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </DashboardLayout>
        </div>
    )
}
