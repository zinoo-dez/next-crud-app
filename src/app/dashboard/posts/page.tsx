"use client"
import DashboardLayout from '@/components/DashboardLayout'
import React, { useEffect, useState } from 'react'
import { getPosts } from '@/lib/posts/api';
import { Post } from '@/lib/posts/types';
import Link from 'next/link';
import PostDropDownAction from '@/components/PostDrop-down-action';

export default function Posts() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const data = await getPosts();
                setPosts(data);
            } catch (error) {
                console.error('Error fetching posts:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Posts</h2>
                    <div className='flex justify-center items-center h-64'>
                        <div className='text-lg'>Loading posts...</div>
                    </div>
                </DashboardLayout>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-white text-slate-900'>
            <DashboardLayout>
                <h2 className='text-2xl font-bold'>Posts</h2>
                <div className='flex justify-end mb-5'>
                    <button className='bg-blue-500 text-white p-2 rounded'>
                        <Link href='/dashboard/posts/create'>Add Post</Link>
                    </button>
                </div>
                <div className='overflow-x-auto'>
                    <table className='min-w-full border-collapse border border-gray-500'>
                        <thead>
                            <tr className='text-center border-b bg-amber-100'>
                                <th className='px-4 py-2'>ID</th>
                                <th className='px-4 py-2'>Title</th>
                                <th className='px-4 py-2'>Author</th>
                                <th className='px-4 py-2'>Category</th>
                                <th className='px-4 py-2'>Reading Time</th>
                                <th className='px-4 py-2'>Stats</th>
                                <th className='px-4 py-2'>Status</th>
                                <th className='px-4 py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {posts.map((post: Post) => (
                                <tr key={post.id} className='text-center border-b bg-slate-100'>
                                    <td className='px-4 py-2 text-xs font-mono'>{post.id}</td>
                                    <td className='px-4 py-2 text-left max-w-xs'>
                                        <div>
                                            <div className='font-semibold'>{post.title}</div>
                                            <div className='text-sm text-gray-600 truncate'>{post.excerpt}</div>
                                        </div>
                                    </td>
                                    <td className='px-4 py-2'>
                                        <div className='flex items-center justify-center space-x-2'>
                                            <img
                                                src={post.author.profile_image}
                                                alt={post.author.name}
                                                className='w-8 h-8 rounded-full'
                                            />
                                            <div className='text-left'>
                                                <div className='font-medium'>{post.author.name}</div>
                                                <div className='text-xs text-gray-600'>{post.author.job_title}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className='px-4 py-2'>
                                        <span className='bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full'>
                                            {post.category.name}
                                        </span>
                                    </td>
                                    <td className='px-4 py-2'>{post.reading_time} min</td>
                                    <td className='px-4 py-2'>
                                        <div className='text-xs space-y-1'>
                                            <div>👏 {post.claps_count}</div>
                                            <div>💬 {post.responses_count}</div>
                                            <div>👁️ {post.reads_count}</div>
                                        </div>
                                    </td>
                                    <td className='px-4 py-2'>
                                        <div className='space-y-1'>
                                            {post.is_featured && (
                                                <span className='bg-yellow-100 text-yellow-800 text-xs px-2 py-1 rounded-full block'>
                                                    Featured
                                                </span>
                                            )}
                                            {post.is_member_only && (
                                                <span className='bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full block'>
                                                    Member Only
                                                </span>
                                            )}
                                        </div>
                                    </td>
                                    <td className='px-4 py-2'>
                                        <PostDropDownAction id={post.id} />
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
