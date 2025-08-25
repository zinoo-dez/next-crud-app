"use client"
import DashboardLayout from '@/components/DashboardLayout'
import React, { useEffect, useState } from 'react'
import { getUsers } from '@/lib/users/api';
import { User } from '@/lib/users/types';
import Link from 'next/link';
import UserDropDownAction from '@/components/UserDrop-down-action';

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  if (loading) {
    return (
      <div className='min-h-screen bg-white text-slate-900'>
        <DashboardLayout>
          <h2 className='text-2xl font-bold'>Users</h2>
          <div className='flex justify-center items-center h-64'>
            <div className='text-lg'>Loading users...</div>
          </div>
        </DashboardLayout>
      </div>
    );
  }

  return (
    <div className='min-h-screen bg-white text-slate-900'>
      <DashboardLayout>
        <h2 className='text-2xl font-bold'>Users</h2>
        <div className='flex justify-end mb-5'>
          <button className='bg-blue-500 text-white p-2 rounded'>
            <Link href='/dashboard/users/create'>Add User</Link>
          </button>
        </div>
        <div className='overflow-x-auto'>
          <table className='min-w-full border-collapse border border-gray-500'>
            <thead>
              <tr className='text-center border-b bg-amber-100'>
                <th className='px-4 py-2'>ID</th>
                <th className='px-4 py-2'>User</th>
                <th className='px-4 py-2'>Email</th>
                <th className='px-4 py-2'>Role</th>
                <th className='px-4 py-2'>Status</th>
                <th className='px-4 py-2'>Created</th>
                <th className='px-4 py-2'>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user: User) => (
                <tr key={user.id} className='text-center border-b bg-slate-100'>
                  <td className='px-4 py-2 text-xs font-mono'>{user.id}</td>
                  <td className='px-4 py-2'>
                    <div className='flex items-center justify-center space-x-3'>
                      <img
                        src={user.profile_image || 'https://avatar.iran.liara.run/public'}
                        alt={user.name}
                        className='w-10 h-10 rounded-full'
                      />
                      <div className='text-left'>
                        <div className='font-semibold'>{user.name}</div>
                        <div className='text-sm text-gray-600'>@{user.username}</div>
                        {user.job_title && (
                          <div className='text-xs text-gray-500'>{user.job_title}</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className='px-4 py-2 text-left'>{user.email}</td>
                  <td className='px-4 py-2'>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.role === 'admin' ? 'bg-red-100 text-red-800' :
                        user.role === 'moderator' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-blue-100 text-blue-800'
                      }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className='px-4 py-2'>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${user.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                      {user.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className='px-4 py-2 text-xs'>
                    {new Date(user.created_at).toLocaleDateString()}
                  </td>
                  <td className='px-4 py-2'>
                    <UserDropDownAction id={user.id} />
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
