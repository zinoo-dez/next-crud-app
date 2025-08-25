"use client"
import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { getUserById } from '@/lib/users/api'
import { updateUser } from '@/lib/users/action'
import { User } from '@/lib/users/types'

export default function UserEdit({ params }: { params: { id: string } }) {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        name: '',
        profile_image: '',
        job_title: '',
        bio: '',
        phone: '',
        address: '',
        is_active: true,
        role: 'user' as 'admin' | 'user' | 'moderator'
    });

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const userData = await getUserById(params.id);
                if (userData) {
                    setUser(userData);
                    setFormData({
                        username: userData.username,
                        email: userData.email,
                        name: userData.name,
                        profile_image: userData.profile_image || '',
                        job_title: userData.job_title || '',
                        bio: userData.bio || '',
                        phone: userData.phone || '',
                        address: userData.address || '',
                        is_active: userData.is_active,
                        role: userData.role
                    });
                }
            } catch (error) {
                console.error('Error fetching user:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [params.id]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;

        if (type === 'checkbox') {
            const checked = (e.target as HTMLInputElement).checked;
            setFormData(prev => ({
                ...prev,
                [name]: checked
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);

        try {
            const result = await updateUser(params.id, formData);

            if (result.success) {
                alert('User updated successfully!');
                window.location.href = '/dashboard/users';
            } else {
                alert(`Failed to update user: ${result.error}`);
            }
        } catch (error) {
            console.error('Error updating user:', error);
            alert('Error updating user. Please check your connection.');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Edit User</h2>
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
                    <h2 className='text-2xl font-bold'>Edit User</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg text-red-600'>User not found</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-white text-slate-900'>
            <DashboardLayout>
                <h2 className='text-2xl font-bold'>Edit User</h2>
                <div className='flex justify-end mb-5'>
                    <button className='bg-blue-500 text-white p-2 rounded'>
                        <Link href='/dashboard/users'>Back to Users</Link>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className='p-10 max-w-4xl'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {/* Left Column */}
                        <div className='space-y-6'>
                            <div>
                                <label htmlFor="username" className='block text-sm font-medium text-slate-700'>Username *</label>
                                <input
                                    type="text"
                                    name="username"
                                    id="username"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    required
                                    placeholder="Enter username"
                                />
                            </div>

                            <div>
                                <label htmlFor="email" className='block text-sm font-medium text-slate-700'>Email *</label>
                                <input
                                    type="email"
                                    name="email"
                                    id="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    required
                                    placeholder="user@example.com"
                                />
                            </div>

                            <div>
                                <label htmlFor="name" className='block text-sm font-medium text-slate-700'>Full Name *</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    required
                                    placeholder="Enter full name"
                                />
                            </div>

                            <div>
                                <label htmlFor="profile_image" className='block text-sm font-medium text-slate-700'>Profile Image URL</label>
                                <input
                                    type="url"
                                    name="profile_image"
                                    id="profile_image"
                                    value={formData.profile_image}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    placeholder="https://example.com/avatar.jpg"
                                />
                            </div>

                            <div>
                                <label htmlFor="job_title" className='block text-sm font-medium text-slate-700'>Job Title</label>
                                <input
                                    type="text"
                                    name="job_title"
                                    id="job_title"
                                    value={formData.job_title}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    placeholder="e.g., Software Engineer"
                                />
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className='space-y-6'>
                            <div>
                                <label htmlFor="phone" className='block text-sm font-medium text-slate-700'>Phone Number</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    id="phone"
                                    value={formData.phone}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    placeholder="+1234567890"
                                />
                            </div>

                            <div>
                                <label htmlFor="role" className='block text-sm font-medium text-slate-700'>Role *</label>
                                <select
                                    name="role"
                                    id="role"
                                    value={formData.role}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    required
                                >
                                    <option value="user">User</option>
                                    <option value="moderator">Moderator</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="bio" className='block text-sm font-medium text-slate-700'>Bio</label>
                                <textarea
                                    name="bio"
                                    id="bio"
                                    value={formData.bio}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    rows={4}
                                    placeholder="Tell us about yourself..."
                                />
                            </div>

                            <div>
                                <label htmlFor="address" className='block text-sm font-medium text-slate-700'>Address</label>
                                <textarea
                                    name="address"
                                    id="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    rows={3}
                                    placeholder="Enter your address"
                                />
                            </div>

                            <div className='flex items-center'>
                                <input
                                    type="checkbox"
                                    name="is_active"
                                    id="is_active"
                                    checked={formData.is_active}
                                    onChange={handleInputChange}
                                    className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded'
                                />
                                <label htmlFor="is_active" className='ml-2 block text-sm text-slate-700'>
                                    Active User
                                </label>
                            </div>
                        </div>
                    </div>

                    <div className='mt-8 pt-6 border-t border-gray-200 flex gap-4'>
                        <button
                            type="submit"
                            disabled={saving}
                            className='bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            {saving ? 'Updating User...' : 'Update User'}
                        </button>
                        <Link
                            href={`/dashboard/users/${user.id}`}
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
