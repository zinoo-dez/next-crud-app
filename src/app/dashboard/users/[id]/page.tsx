"use client"
import React, { useEffect, useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { getUserById } from '@/lib/users/api'
import { User } from '@/lib/users/types'

export default function UserDetails({ params }: { params: { id: string } }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const data = await getUserById(params.id);
                setUser(data);
            } catch (error) {
                console.error('Error fetching user:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [params.id]);

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>User Details</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg'>Loading user...</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    if (!user) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>User Details</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg text-red-600'>User not found</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    const getRoleColor = (role: string) => {
        switch (role) {
            case 'admin':
                return 'bg-red-100 text-red-800';
            case 'moderator':
                return 'bg-yellow-100 text-yellow-800';
            case 'user':
                return 'bg-blue-100 text-blue-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusColor = (isActive: boolean) => {
        return isActive
            ? 'bg-green-100 text-green-800'
            : 'bg-red-100 text-red-800';
    };

    return (
        <div className='min-h-screen bg-white text-slate-900'>
            <DashboardLayout>
                <div className='flex justify-between items-center mb-6'>
                    <h2 className='text-2xl font-bold'>User Details</h2>
                    <div className='flex gap-3'>
                        <Link
                            href={`/dashboard/users/${user.id}/edit`}
                            className='bg-blue-500 text-white p-2 px-4 rounded hover:bg-blue-600'
                        >
                            Edit User
                        </Link>
                        <Link
                            href='/dashboard/users'
                            className='bg-gray-500 text-white p-2 px-4 rounded hover:bg-gray-600'
                        >
                            Back to Users
                        </Link>
                    </div>
                </div>

                <div className='bg-white rounded-lg shadow-lg p-8 max-w-6xl'>
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                        {/* Main Content */}
                        <div className='lg:col-span-2 space-y-6'>
                            {/* User Header */}
                            <div className='flex items-center space-x-6'>
                                <div className='relative'>
                                    {user.profile_image ? (
                                        <img
                                            src={user.profile_image}
                                            alt={user.name}
                                            className='w-24 h-24 rounded-full object-cover'
                                        />
                                    ) : (
                                        <div className='w-24 h-24 rounded-full bg-gray-300 flex items-center justify-center'>
                                            <span className='text-2xl text-gray-600 font-semibold'>
                                                {user.name.charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                    )}
                                    <div className={`absolute -bottom-2 -right-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.is_active)}`}>
                                        {user.is_active ? 'Active' : 'Inactive'}
                                    </div>
                                </div>

                                <div className='space-y-2'>
                                    <h1 className='text-3xl font-bold text-gray-900'>{user.name}</h1>
                                    <div className='flex items-center space-x-4'>
                                        <span className='text-lg text-gray-600'>@{user.username}</span>
                                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(user.role)}`}>
                                            {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                                        </span>
                                    </div>
                                    {user.job_title && (
                                        <p className='text-lg text-gray-600'>{user.job_title}</p>
                                    )}
                                </div>
                            </div>

                            {/* Contact Information */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Contact Information</h3>
                                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                                    <div>
                                        <span className='text-sm font-medium text-gray-600'>Email:</span>
                                        <div className='text-gray-900'>{user.email}</div>
                                    </div>
                                    {user.phone && (
                                        <div>
                                            <span className='text-sm font-medium text-gray-600'>Phone:</span>
                                            <div className='text-gray-900'>{user.phone}</div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Bio */}
                            {user.bio && (
                                <div className='bg-gray-50 rounded-lg p-6'>
                                    <h3 className='text-lg font-semibold text-gray-700 mb-4'>Bio</h3>
                                    <p className='text-gray-700 leading-relaxed'>{user.bio}</p>
                                </div>
                            )}

                            {/* Address */}
                            {user.address && (
                                <div className='bg-gray-50 rounded-lg p-6'>
                                    <h3 className='text-lg font-semibold text-gray-700 mb-4'>Address</h3>
                                    <p className='text-gray-700'>{user.address}</p>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className='space-y-6'>
                            {/* User Information */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>User Information</h3>
                                <div className='space-y-3 text-sm'>
                                    <div>
                                        <span className='text-gray-600'>User ID:</span>
                                        <div className='font-mono text-gray-900'>{user.id}</div>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Username:</span>
                                        <div className='text-gray-900'>@{user.username}</div>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Role:</span>
                                        <div className='text-gray-900'>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
                                                {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                                            </span>
                                        </div>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Status:</span>
                                        <div className='text-gray-900'>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(user.is_active)}`}>
                                                {user.is_active ? 'Active' : 'Inactive'}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Account Statistics */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Account Statistics</h3>
                                <div className='space-y-3'>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-600'>Account Created:</span>
                                        <span className='font-semibold'>{new Date(user.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-600'>Last Updated:</span>
                                        <span className='font-semibold'>{new Date(user.updated_at).toLocaleDateString()}</span>
                                    </div>
                                    {user.last_login && (
                                        <div className='flex justify-between'>
                                            <span className='text-gray-600'>Last Login:</span>
                                            <span className='font-semibold'>{new Date(user.last_login).toLocaleDateString()}</span>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Quick Actions</h3>
                                <div className='space-y-3'>
                                    <Link
                                        href={`/dashboard/users/${user.id}/edit`}
                                        className='block w-full bg-blue-500 text-white text-center py-2 px-4 rounded hover:bg-blue-600 transition-colors'
                                    >
                                        Edit User
                                    </Link>
                                    <button
                                        className='block w-full bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600 transition-colors'
                                        onClick={() => {
                                            if (confirm('Are you sure you want to delete this user?')) {
                                                // Handle delete
                                                console.log('Delete user:', user.id);
                                            }
                                        }}
                                    >
                                        Delete User
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className='mt-8 pt-6 border-t border-gray-200 flex gap-4'>
                        <Link
                            href={`/dashboard/users/${user.id}/edit`}
                            className='bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors'
                        >
                            Edit User
                        </Link>
                        <Link
                            href='/dashboard/users'
                            className='bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors'
                        >
                            Back to Users
                        </Link>
                    </div>
                </div>
            </DashboardLayout>
        </div>
    )
}
