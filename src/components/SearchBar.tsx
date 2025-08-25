"use client"
import React, { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { getCategories } from '@/lib/categories/api'
import { getProducts } from '@/lib/products/api'
import { getUsers } from '@/lib/users/api'
import { getOrders } from '@/lib/orders/api'
import { getPosts } from '@/lib/posts/api'

interface SearchResult {
    type: 'category' | 'product' | 'user' | 'order' | 'post';
    id: string;
    title: string;
    description: string;
    url: string;
}

export default function SearchBar() {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const searchRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
                setShowResults(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const searchData = async () => {
            if (query.trim().length < 2) {
                setResults([]);
                setShowResults(false);
                return;
            }

            setIsSearching(true);
            try {
                const [categories, products, users, orders, posts] = await Promise.all([
                    getCategories(),
                    getProducts(),
                    getUsers(),
                    getOrders(),
                    getPosts()
                ]);

                const searchResults: SearchResult[] = [];

                // Search in categories
                categories.forEach(category => {
                    if (category.name.toLowerCase().includes(query.toLowerCase()) ||
                        category.title.toLowerCase().includes(query.toLowerCase())) {
                        searchResults.push({
                            type: 'category',
                            id: category.id,
                            title: category.name,
                            description: category.title,
                            url: `/dashboard/categories/${category.id}`
                        });
                    }
                });

                // Search in products
                products.forEach(product => {
                    if (product.name.toLowerCase().includes(query.toLowerCase()) ||
                        product.description.toLowerCase().includes(query.toLowerCase())) {
                        searchResults.push({
                            type: 'product',
                            id: product.id,
                            title: product.name,
                            description: `$${product.price} - ${product.category}`,
                            url: `/dashboard/products/${product.id}`
                        });
                    }
                });

                // Search in users
                users.forEach(user => {
                    if (user.name.toLowerCase().includes(query.toLowerCase()) ||
                        user.username.toLowerCase().includes(query.toLowerCase()) ||
                        user.email.toLowerCase().includes(query.toLowerCase())) {
                        searchResults.push({
                            type: 'user',
                            id: user.id,
                            title: user.name,
                            description: `@${user.username} - ${user.role}`,
                            url: `/dashboard/users/${user.id}`
                        });
                    }
                });

                // Search in orders
                orders.forEach(order => {
                    if (order.order_number.toLowerCase().includes(query.toLowerCase()) ||
                        order.customer_name.toLowerCase().includes(query.toLowerCase())) {
                        searchResults.push({
                            type: 'order',
                            id: order.id,
                            title: order.order_number,
                            description: `${order.customer_name} - $${order.total_amount.toFixed(2)}`,
                            url: `/dashboard/orders/${order.id}`
                        });
                    }
                });

                // Search in posts
                posts.forEach(post => {
                    if (post.title.toLowerCase().includes(query.toLowerCase()) ||
                        post.excerpt.toLowerCase().includes(query.toLowerCase())) {
                        searchResults.push({
                            type: 'post',
                            id: post.id,
                            title: post.title,
                            description: `${post.author.name} - ${post.reading_time} min read`,
                            url: `/dashboard/posts/${post.id}`
                        });
                    }
                });

                setResults(searchResults.slice(0, 10)); // Limit to 10 results
                setShowResults(true);
            } catch (error) {
                console.error('Error searching:', error);
                setResults([]);
            } finally {
                setIsSearching(false);
            }
        };

        const debounceTimer = setTimeout(searchData, 300);
        return () => clearTimeout(debounceTimer);
    }, [query]);

    const getTypeIcon = (type: string) => {
        switch (type) {
            case 'category':
                return (
                    <svg className='w-4 h-4 text-blue-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10' />
                    </svg>
                );
            case 'product':
                return (
                    <svg className='w-4 h-4 text-green-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4' />
                    </svg>
                );
            case 'user':
                return (
                    <svg className='w-4 h-4 text-purple-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z' />
                    </svg>
                );
            case 'order':
                return (
                    <svg className='w-4 h-4 text-orange-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' />
                    </svg>
                );
            case 'post':
                return (
                    <svg className='w-4 h-4 text-pink-500' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' />
                    </svg>
                );
            default:
                return null;
        }
    };

    const getTypeColor = (type: string) => {
        switch (type) {
            case 'category': return 'bg-blue-100 text-blue-800';
            case 'product': return 'bg-green-100 text-green-800';
            case 'user': return 'bg-purple-100 text-purple-800';
            case 'order': return 'bg-orange-100 text-orange-800';
            case 'post': return 'bg-pink-100 text-pink-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className='relative' ref={searchRef}>
            <div className='relative'>
                <input
                    type='text'
                    placeholder='Search categories, products, users, orders, posts...'
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className='w-full px-4 py-2 pl-10 pr-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                />
                <div className='absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'>
                    <svg className='h-5 w-5 text-gray-400' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z' />
                    </svg>
                </div>
                {isSearching && (
                    <div className='absolute inset-y-0 right-0 pr-3 flex items-center'>
                        <svg className='animate-spin h-5 w-5 text-gray-400' fill='none' viewBox='0 0 24 24'>
                            <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4'></circle>
                            <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z'></path>
                        </svg>
                    </div>
                )}
            </div>

            {/* Search Results Dropdown */}
            {showResults && results.length > 0 && (
                <div className='absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto'>
                    <div className='p-2'>
                        <div className='text-xs font-medium text-gray-500 uppercase tracking-wide px-3 py-2'>
                            Search Results ({results.length})
                        </div>
                        {results.map((result, index) => (
                            <Link
                                key={`${result.type}-${result.id}`}
                                href={result.url}
                                onClick={() => {
                                    setShowResults(false);
                                    setQuery('');
                                }}
                                className='block px-3 py-2 hover:bg-gray-50 rounded-md transition-colors'
                            >
                                <div className='flex items-center space-x-3'>
                                    {getTypeIcon(result.type)}
                                    <div className='flex-1 min-w-0'>
                                        <div className='flex items-center space-x-2'>
                                            <p className='text-sm font-medium text-gray-900 truncate'>
                                                {result.title}
                                            </p>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(result.type)}`}>
                                                {result.type}
                                            </span>
                                        </div>
                                        <p className='text-sm text-gray-500 truncate'>
                                            {result.description}
                                        </p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            {/* No Results */}
            {showResults && query.length >= 2 && results.length === 0 && !isSearching && (
                <div className='absolute z-50 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg'>
                    <div className='p-4 text-center text-gray-500'>
                        No results found for "{query}"
                    </div>
                </div>
            )}
        </div>
    )
}
