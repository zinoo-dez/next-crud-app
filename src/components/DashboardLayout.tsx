"use client"
import React, { useState } from 'react'
import Sidebar from "./Sidebar"
import SearchBar from "./SearchBar"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const [showUserMenu, setShowUserMenu] = useState(false);

    return (
        <div className='min-h-screen bg-gray-50'>
            {/* Header */}
            <header className='bg-white shadow-sm border-b border-gray-200'>
                <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                    <div className='flex justify-between items-center h-16'>
                        {/* Logo and Title */}
                        <div className='flex items-center'>
                            <div className='flex-shrink-0'>
                                <h1 className='text-2xl font-bold text-gray-900'>Dashboard</h1>
                            </div>
                        </div>

                        {/* Search Bar */}
                        <div className='flex-1 max-w-lg mx-8'>
                            <SearchBar />
                        </div>

                        {/* User Menu */}
                        <div className='flex items-center space-x-4'>
                            {/* Notifications */}
                            <button className='p-2 text-gray-400 hover:text-gray-500 relative'>
                                <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 17h5l-5 5v-5zM4 19h6a2 2 0 002-2V7a2 2 0 00-2-2H4a2 2 0 00-2 2v10a2 2 0 002 2z' />
                                </svg>
                                <span className='absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-400'></span>
                            </button>

                            {/* User Profile */}
                            <div className='relative'>
                                <button
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className='flex items-center space-x-3 text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500'
                                >
                                    <img
                                        className='h-8 w-8 rounded-full'
                                        src='https://avatar.iran.liara.run/public'
                                        alt='User avatar'
                                    />
                                    <span className='text-gray-700 font-medium'>Admin User</span>
                                    <svg className='w-4 h-4 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
                                    </svg>
                                </button>

                                {/* User Dropdown Menu */}
                                {showUserMenu && (
                                    <div className='absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50'>
                                        <a href='#' className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
                                            Your Profile
                                        </a>
                                        <a href='#' className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
                                            Settings
                                        </a>
                                        <a href='#' className='block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100'>
                                            Sign out
                                        </a>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className='flex'>
                <Sidebar />
                <main className='flex-1 p-6 bg-gray-50'>
                    {children}
                </main>
            </div>
        </div>
    )
}