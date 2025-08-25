"use client"
import React, { useEffect, useState } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { getPostById } from '@/lib/posts/api'
import { Post } from '@/lib/posts/types'

export default function PostDetails({ params }: { params: { id: string } }) {
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const data = await getPostById(params.id);
                setPost(data);
            } catch (error) {
                console.error('Error fetching post:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPost();
    }, [params.id]);

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Post Details</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg'>Loading post...</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    if (!post) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Post Details</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg text-red-600'>Post not found</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-white text-slate-900'>
            <DashboardLayout>
                <div className='flex justify-between items-center mb-6'>
                    <h2 className='text-2xl font-bold'>Post Details</h2>
                    <div className='flex gap-3'>
                        <Link
                            href={`/dashboard/posts/${post.id}/edit`}
                            className='bg-blue-500 text-white p-2 px-4 rounded hover:bg-blue-600'
                        >
                            Edit Post
                        </Link>
                        <Link
                            href='/dashboard/posts'
                            className='bg-gray-500 text-white p-2 px-4 rounded hover:bg-gray-600'
                        >
                            Back to Posts
                        </Link>
                    </div>
                </div>

                <div className='bg-white rounded-lg shadow-lg p-8 max-w-6xl'>
                    <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                        {/* Main Content */}
                        <div className='lg:col-span-2 space-y-6'>
                            {/* Post Header */}
                            <div className='space-y-4'>
                                <h1 className='text-3xl font-bold text-gray-900'>{post.title}</h1>
                                <p className='text-lg text-gray-600 leading-relaxed'>{post.excerpt}</p>

                                {/* Post Meta */}
                                <div className='flex items-center space-x-4 text-sm text-gray-500'>
                                    <span>📖 {post.reading_time} min read</span>
                                    <span>📅 {new Date(post.published_at).toLocaleDateString()}</span>
                                    {post.is_featured && (
                                        <span className='bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs'>
                                            Featured
                                        </span>
                                    )}
                                    {post.is_member_only && (
                                        <span className='bg-purple-100 text-purple-800 px-2 py-1 rounded-full text-xs'>
                                            Member Only
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Cover Image */}
                            {post.cover_image && (
                                <div className='space-y-2'>
                                    <h3 className='text-lg font-semibold text-gray-700'>Cover Image</h3>
                                    <img
                                        src={post.cover_image}
                                        alt={post.title}
                                        className='w-full h-64 object-cover rounded-lg'
                                    />
                                </div>
                            )}

                            {/* Topics */}
                            {post.topics.length > 0 && (
                                <div className='space-y-2'>
                                    <h3 className='text-lg font-semibold text-gray-700'>Topics</h3>
                                    <div className='flex flex-wrap gap-2'>
                                        {post.topics.map((topic) => (
                                            <span key={topic.id} className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm'>
                                                {topic.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Tags */}
                            {post.tags.length > 0 && (
                                <div className='space-y-2'>
                                    <h3 className='text-lg font-semibold text-gray-700'>Tags</h3>
                                    <div className='flex flex-wrap gap-2'>
                                        {post.tags.map((tag) => (
                                            <span key={tag.id} className='bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm'>
                                                {tag.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Sidebar */}
                        <div className='space-y-6'>
                            {/* Author Information */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Author</h3>
                                <div className='flex items-center space-x-3 mb-3'>
                                    <img
                                        src={post.author.profile_image}
                                        alt={post.author.name}
                                        className='w-12 h-12 rounded-full'
                                    />
                                    <div>
                                        <div className='font-semibold text-gray-900'>{post.author.name}</div>
                                        <div className='text-sm text-gray-600'>@{post.author.username}</div>
                                    </div>
                                </div>
                                {post.author.job_title && (
                                    <div className='text-sm text-gray-600 mb-2'>{post.author.job_title}</div>
                                )}
                                {post.author.bio && (
                                    <div className='text-sm text-gray-600'>{post.author.bio}</div>
                                )}
                            </div>

                            {/* Category */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Category</h3>
                                <span className='bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm'>
                                    {post.category.name}
                                </span>
                            </div>

                            {/* Statistics */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Statistics</h3>
                                <div className='space-y-3'>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-600'>👏 Claps</span>
                                        <span className='font-semibold'>{post.claps_count.toLocaleString()}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-600'>💬 Responses</span>
                                        <span className='font-semibold'>{post.responses_count.toLocaleString()}</span>
                                    </div>
                                    <div className='flex justify-between'>
                                        <span className='text-gray-600'>👁️ Reads</span>
                                        <span className='font-semibold'>{post.reads_count.toLocaleString()}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Post Information */}
                            <div className='bg-gray-50 rounded-lg p-6'>
                                <h3 className='text-lg font-semibold text-gray-700 mb-4'>Post Information</h3>
                                <div className='space-y-3 text-sm'>
                                    <div>
                                        <span className='text-gray-600'>Post ID:</span>
                                        <div className='font-mono text-gray-900'>{post.id}</div>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Slug:</span>
                                        <div className='font-mono text-gray-900'>{post.slug}</div>
                                    </div>
                                    <div>
                                        <span className='text-gray-600'>Created:</span>
                                        <div className='text-gray-900'>{new Date(post.published_at).toLocaleDateString()}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className='mt-8 pt-6 border-t border-gray-200 flex gap-4'>
                        <Link
                            href={`/dashboard/posts/${post.id}/edit`}
                            className='bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors'
                        >
                            Edit Post
                        </Link>
                        <Link
                            href='/dashboard/posts'
                            className='bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors'
                        >
                            Back to Posts
                        </Link>
                    </div>
                </div>
            </DashboardLayout>
        </div>
    )
}
