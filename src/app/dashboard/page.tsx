"use client"
import DashboardLayout from '@/components/DashboardLayout'
import React, { useEffect, useState, useCallback, useMemo } from 'react'
import Link from 'next/link'
import { getCategories } from '@/lib/categories/api'
import { getProducts } from '@/lib/products/api'
import { getUsers } from '@/lib/users/api'
import { getOrders } from '@/lib/orders/api'
import { getPosts } from '@/lib/posts/api'

// Better type definitions
interface Product {
  id: string;
  name: string;
  price: number;
  image?: string;
}

interface Order {
  id: string;
  order_number: string;
  status: string;
  payment_status: string;
  customer_name: string;
  total_amount: number;
}

interface Post {
  id: string;
  title: string;
  author: {
    name: string;
  };
  reading_time: number;
}

interface DashboardStats {
  totalCategories: number;
  totalProducts: number;
  totalUsers: number;
  totalOrders: number;
  totalPosts: number;
  recentOrders: Order[];
  recentPosts: Post[];
  topProducts: Product[];
}

export default function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCategories: 0,
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0,
    totalPosts: 0,
    recentOrders: [],
    recentPosts: [],
    topProducts: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Memoized calculations to prevent unnecessary recalculations
  const processedData = useMemo(() => {
    if (!stats.recentOrders.length && !stats.recentPosts.length && !stats.topProducts.length) {
      return null;
    }

    return {
      recentOrders: stats.recentOrders.slice(0, 5),
      recentPosts: stats.recentPosts.slice(0, 5),
      topProducts: stats.topProducts
        .sort((a, b) => b.price - a.price)
        .slice(0, 5)
    };
  }, [stats.recentOrders, stats.recentPosts, stats.topProducts]);

  const fetchDashboardData = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);

      const [categories, products, users, orders, posts] = await Promise.all([
        getCategories(),
        getProducts(),
        getUsers(),
        getOrders(),
        getPosts()
      ]);

      // Type guard to ensure data is valid
      if (!Array.isArray(categories) || !Array.isArray(products) ||
        !Array.isArray(users) || !Array.isArray(orders) || !Array.isArray(posts)) {
        throw new Error('Invalid data received from API');
      }

      // Calculate recent orders (last 5)
      const recentOrders = orders.slice(0, 5);

      // Calculate recent posts (last 5)
      const recentPosts = posts.slice(0, 5);

      // Calculate top products (by price, showing top 5)
      const topProducts = products
        .filter(product => typeof product.price === 'number' && !isNaN(product.price))
        .sort((a, b) => b.price - a.price)
        .slice(0, 5);

      setStats({
        totalCategories: categories.length,
        totalProducts: products.length,
        totalUsers: users.length,
        totalOrders: orders.length,
        totalPosts: posts.length,
        recentOrders,
        recentPosts,
        topProducts
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setError(error instanceof Error ? error.message : 'Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  const getStatusColor = useCallback((status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'shipped': return 'bg-purple-100 text-purple-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }, []);

  const getPaymentStatusColor = useCallback((status: string) => {
    switch (status.toLowerCase()) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'paid': return 'bg-green-100 text-green-800';
      case 'failed': return 'bg-red-100 text-red-800';
      case 'refunded': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }, []);

  // Error state
  if (error) {
    return (
      <div className='min-h-screen bg-white text-slate-900'>
        <DashboardLayout>
          <div className='flex flex-col justify-center items-center h-64'>
            <div className='text-red-600 text-lg mb-4'>Error loading dashboard</div>
            <div className='text-gray-600 mb-4'>{error}</div>
            <button
              onClick={fetchDashboardData}
              className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors'
            >
              Try Again
            </button>
          </div>
        </DashboardLayout>
      </div>
    );
  }

  if (loading) {
    return (
      <div className='min-h-screen bg-white text-slate-900'>
        <DashboardLayout>
          <div className='flex justify-center items-center h-64'>
            <div className='flex flex-col items-center'>
              <div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4'></div>
              <div className='text-lg text-gray-600'>Loading dashboard...</div>
            </div>
          </div>
        </DashboardLayout>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-white text-slate-900'>
      <DashboardLayout>
        {/* Welcome Header */}
        <div className='mb-8'>
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>Welcome to Dashboard</h1>
          <p className='text-gray-600'>Manage your business operations efficiently</p>
        </div>

        {/* Statistics Cards */}
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8'>
        {/* Total Categories */}
          <div className='bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-blue-100 text-sm font-medium'>Total Categories</p>
                <p className='text-3xl font-bold'>{stats.totalCategories ?? 0}</p>
              </div>
              <div className='text-blue-200'>
                <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' />
                </svg>
              </div>
            </div>
            <Link href='/dashboard/categories' className='text-blue-100 text-sm hover:text-white transition-colors'>
              View all →
            </Link>
          </div>
          {/* Total Posts */}
          <div className='bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg p-6 text-white'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-pink-100 text-sm font-medium'>Total Posts</p>
                <p className='text-3xl font-bold'>{stats.totalPosts}</p>
              </div>
              <div className='text-pink-200'>
                <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' />
                </svg>
              </div>
            </div>
            <Link href='/dashboard/posts' className='text-pink-100 text-sm hover:text-white transition-colors'>
              View all →
            </Link>
          </div>

          {/* Total Products */}
          <div className='bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-green-100 text-sm font-medium'>Total Products</p>
                <p className='text-3xl font-bold'>{stats.totalProducts}</p>
              </div>
              <div className='text-green-200'>
                <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' />
                </svg>
              </div>
            </div>
            <Link href='/dashboard/products' className='text-green-100 text-sm hover:text-white transition-colors'>
              View all →
            </Link>
          </div>

          {/* Total Users */}
          <div className='bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-purple-100 text-sm font-medium'>Total Users</p>
                <p className='text-3xl font-bold'>{stats.totalUsers}</p>
              </div>
              <div className='text-purple-200'>
                <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z' />
                </svg>
              </div>
            </div>
            <Link href='/dashboard/users' className='text-purple-100 text-sm hover:text-white transition-colors'>
              View all →
            </Link>
          </div>

          {/* Total Orders */}
          <div className='bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 text-white'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-orange-100 text-sm font-medium'>Total Orders</p>
                <p className='text-3xl font-bold'>{stats.totalOrders}</p>
              </div>
              <div className='text-orange-200'>
                <svg className='w-8 h-8' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' />
                </svg>
              </div>
            </div>
            <Link href='/dashboard/orders' className='text-orange-100 text-sm hover:text-white transition-colors'>
              View all →
            </Link>
          </div>

        
        </div>

        {/* Quick Actions */}
        <div className='bg-white rounded-lg shadow-lg p-6 mb-8'>
          <h2 className='text-xl font-semibold text-gray-900 mb-4'>Quick Actions</h2>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
            {/* Add Category */}
            <Link href='/dashboard/categories/create' className='bg-blue-50 hover:bg-blue-100 rounded-lg p-4 text-center transition-colors'>
              <div className='text-blue-600 mb-2'>
                <svg className='w-8 h-8 mx-auto' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 6v6m0 0v6m0-6h6m-6 0H6' />
                </svg>
              </div>
              <p className='text-blue-800 font-medium'>Add Category</p>
            </Link>

            {/* Add Product */}
            <Link href='/dashboard/products/create' className='bg-green-50 hover:bg-green-100 rounded-lg p-4 text-center transition-colors'>
              <div className='text-green-600 mb-2'>
                <svg className='w-8 h-8 mx-auto' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 6v6m0 0v6m0-6h6m-6 0H6' />
                </svg>
              </div>
              <p className='text-green-800 font-medium'>Add Product</p>
            </Link>

            <Link href='/dashboard/users/create' className='bg-purple-50 hover:bg-purple-100 rounded-lg p-4 text-center transition-colors'>
              <div className='text-purple-600 mb-2'>
                <svg className='w-8 h-8 mx-auto' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z' />
                </svg>
              </div>
              <p className='text-purple-800 font-medium'>Add User</p>
            </Link>

            <Link href='/dashboard/orders/create' className='bg-orange-50 hover:bg-orange-100 rounded-lg p-4 text-center transition-colors'>
              <div className='text-orange-600 mb-2'>
                <svg className='w-8 h-8 mx-auto' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 6v6m0 0v6m0-6h6m-6 0H6' />
                </svg>
              </div>
              <p className='text-orange-800 font-medium'>Create Order</p>
            </Link>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8'>
          {/* Recent Orders */}
          <div className='bg-white rounded-lg shadow-lg p-6'>
            <div className='flex justify-between items-center mb-4'>
              <h2 className='text-xl font-semibold text-gray-900'>Recent Orders</h2>
              <Link href='/dashboard/orders' className='text-blue-600 hover:text-blue-800 text-sm font-medium'>
                View all →
              </Link>
            </div>
            <div className='space-y-3'>
              {stats.recentOrders.length > 0 ? (
                stats.recentOrders.map((order) => (
                  <div key={order.id} className='flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors'>
                    <div className='flex-1'>
                      <div className='flex items-center space-x-3'>
                        <div className='text-sm font-medium text-gray-900'>
                          {order.order_number}
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPaymentStatusColor(order.payment_status)}`}>
                          {order.payment_status}
                        </span>
                      </div>
                      <div className='text-sm text-gray-600 mt-1'>
                        {order.customer_name} • ${typeof order.total_amount === 'number' ? order.total_amount.toFixed(2) : '0.00'}
                      </div>
                    </div>
                    <Link
                      href={`/dashboard/orders/${order.id}`}
                      className='text-blue-600 hover:text-blue-800 text-sm hover:underline transition-colors'
                    >
                      View →
                    </Link>
                  </div>
                ))
              ) : (
                <div className='text-center py-8 text-gray-500'>
                  <svg className='w-12 h-12 text-gray-300 mx-auto mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' />
                  </svg>
                  No orders yet
                </div>
              )}
            </div>
          </div>

          {/* Recent Posts */}
          <div className='bg-white rounded-lg shadow-lg p-6'>
            <div className='flex justify-between items-center mb-4'>
              <h2 className='text-xl font-semibold text-gray-900'>Recent Posts</h2>
              <Link href='/dashboard/posts' className='text-blue-600 hover:text-blue-800 text-sm font-medium'>
                View all →
              </Link>
            </div>
            <div className='space-y-3'>
              {stats.recentPosts.length > 0 ? (
                stats.recentPosts.map((post) => (
                  <div key={post.id} className='flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors'>
                    <div className='flex-1'>
                      <div className='text-sm font-medium text-gray-900 line-clamp-1'>
                        {post.title}
                      </div>
                      <div className='text-sm text-gray-600 mt-1'>
                        {post.author?.name || 'Unknown Author'} • {typeof post?.reading_time === 'number' ? post?.reading_time : 0} min read
                      </div>
                    </div>
                    <Link
                      href={`/dashboard/posts/${post.id}`}
                      className='text-blue-600 hover:text-blue-800 text-sm hover:underline transition-colors'
                    >
                      View →
                    </Link>
                  </div>
                ))
              ) : (
                <div className='text-center py-8 text-gray-500'>
                  <svg className='w-12 h-12 text-gray-300 mx-auto mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' />
                  </svg>
                  No posts yet
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Top Products */}
        <div className='mt-8 bg-white rounded-lg shadow-lg p-6'>
          <div className='flex justify-between items-center mb-4'>
            <h2 className='text-xl font-semibold text-gray-900'>Top Products by Price</h2>
            <Link href='/dashboard/products' className='text-blue-600 hover:text-blue-800 text-sm font-medium'>
              View all →
            </Link>
          </div>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4'>
            {stats.topProducts.length > 0 ? (
              stats.topProducts.map((product) => (
                <div key={product.id} className='bg-gray-50 rounded-lg p-4 text-center hover:shadow-md transition-shadow'>
                  <div className='w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-3 flex items-center justify-center overflow-hidden'>
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        className='w-full h-full object-cover rounded-lg'
                        loading="lazy"
                      />
                    ) : (
                      <svg className='w-8 h-8 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' />
                      </svg>
                    )}
                  </div>
                  <h3 className='font-medium text-gray-900 text-sm mb-1 line-clamp-2'>
                    {product.name}
                  </h3>
                  <p className='text-green-600 font-bold'>${typeof product.price === 'number' ? product.price.toFixed(2) : '0.00'}</p>
                  <Link
                    href={`/dashboard/products/${product.id}`}
                    className='text-blue-600 hover:text-blue-800 text-xs mt-2 inline-block hover:underline transition-colors'
                  >
                    View Details →
                  </Link>
                </div>
              ))
            ) : (
              <div className='col-span-full text-center py-8 text-gray-500'>
                <svg className='w-12 h-12 text-gray-300 mx-auto mb-4' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                  <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' />
                </svg>
                No products yet
              </div>
            )}
          </div>
        </div>
      </DashboardLayout>
    </div>
  )
}
