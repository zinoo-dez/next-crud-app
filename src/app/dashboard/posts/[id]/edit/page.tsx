"use client"
import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/DashboardLayout'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { getPostById } from '@/lib/posts/api'
import { updatePost } from '@/lib/posts/action'
import { getCategories } from '@/lib/categories/api'
import { Category } from '@/lib/categories/types'
import { Post } from '@/lib/posts/types'

export default function PostEdit({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [post, setPost] = useState<Post | null>(null);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        excerpt: '',
        reading_time: 5,
        cover_image: '',
        is_featured: false,
        is_member_only: false,
        category_id: '',
        topics: [] as string[],
        tags: [] as string[]
    });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [postData, categoriesData] = await Promise.all([
                    getPostById(params.id),
                    getCategories()
                ]);

                if (postData) {
                    setPost(postData);
                    setFormData({
                        title: postData.title,
                        excerpt: postData.excerpt,
                        reading_time: postData.reading_time,
                        cover_image: postData.cover_image || '',
                        is_featured: postData.is_featured,
                        is_member_only: postData.is_member_only,
                        category_id: postData.category.id,
                        topics: postData.topics.map(t => t.name),
                        tags: postData.tags.map(t => t.name)
                    });
                }

                setCategories(categoriesData);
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
            // Find the selected category
            const selectedCategory = categories.find(cat => cat.id === formData.category_id);

            if (!selectedCategory) {
                alert('Please select a category');
                setSaving(false);
                return;
            }

            // Prepare post data for update
            const postData = {
                title: formData.title,
                excerpt: formData.excerpt,
                reading_time: formData.reading_time,
                cover_image: formData.cover_image || undefined,
                is_featured: formData.is_featured,
                is_member_only: formData.is_member_only,
                category: {
                    id: selectedCategory.id,
                    name: selectedCategory.name,
                    slug: selectedCategory.title.toLowerCase().replace(/\s+/g, '-')
                },
                topics: formData.topics.map(topic => ({
                    id: `topic_${Date.now()}_${Math.random()}`,
                    name: topic,
                    slug: topic.toLowerCase().replace(/\s+/g, '-')
                })),
                tags: formData.tags.map(tag => ({
                    id: `tag_${Date.now()}_${Math.random()}`,
                    name: tag,
                    slug: tag.toLowerCase().replace(/\s+/g, '-')
                }))
            };

            const result = await updatePost(params.id, postData);

            if (result.success) {
                alert('Post updated successfully!');
                window.location.href = '/dashboard/posts';
            } else {
                alert(`Failed to update post: ${result.error}`);
            }
        } catch (error) {
            console.error('Error updating post:', error);
            alert('Error updating post. Please check your connection.');
        } finally {
            setSaving(false);
        }
    };

    const addTopic = () => {
        const topic = prompt('Enter topic name:');
        if (topic && topic.trim()) {
            setFormData(prev => ({
                ...prev,
                topics: [...prev.topics, topic.trim()]
            }));
        }
    };

    const removeTopic = (index: number) => {
        setFormData(prev => ({
            ...prev,
            topics: prev.topics.filter((_, i) => i !== index)
        }));
    };

    const addTag = () => {
        const tag = prompt('Enter tag name:');
        if (tag && tag.trim()) {
            setFormData(prev => ({
                ...prev,
                tags: [...prev.tags, tag.trim()]
            }));
        }
    };

    const removeTag = (index: number) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags.filter((_, i) => i !== index)
        }));
    };

    if (loading) {
        return (
            <div className='min-h-screen bg-white text-slate-900'>
                <DashboardLayout>
                    <h2 className='text-2xl font-bold'>Edit Post</h2>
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
                    <h2 className='text-2xl font-bold'>Edit Post</h2>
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
                <h2 className='text-2xl font-bold'>Edit Post</h2>
                <div className='flex justify-end mb-5'>
                    <button className='bg-blue-500 text-white p-2 rounded'>
                        <Link href='/dashboard/posts'>Back to Posts</Link>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className='p-10 max-w-4xl'>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                        {/* Left Column */}
                        <div className='space-y-6'>
                            <div>
                                <label htmlFor="title" className='block text-sm font-medium text-slate-700'>Post Title *</label>
                                <input
                                    type="text"
                                    name="title"
                                    id="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    required
                                    placeholder="Enter post title"
                                />
                            </div>

                            <div>
                                <label htmlFor="excerpt" className='block text-sm font-medium text-slate-700'>Excerpt *</label>
                                <textarea
                                    name="excerpt"
                                    id="excerpt"
                                    value={formData.excerpt}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    rows={4}
                                    required
                                    placeholder="Brief description of the post"
                                />
                            </div>

                            <div>
                                <label htmlFor="cover_image" className='block text-sm font-medium text-slate-700'>Cover Image URL</label>
                                <input
                                    type="url"
                                    name="cover_image"
                                    id="cover_image"
                                    value={formData.cover_image}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    placeholder="https://example.com/image.jpg"
                                />
                            </div>

                            <div>
                                <label htmlFor="reading_time" className='block text-sm font-medium text-slate-700'>Reading Time (minutes) *</label>
                                <input
                                    type="number"
                                    name="reading_time"
                                    id="reading_time"
                                    value={formData.reading_time}
                                    onChange={handleInputChange}
                                    min="1"
                                    max="120"
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    required
                                />
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className='space-y-6'>
                            <div>
                                <label htmlFor="category_id" className='block text-sm font-medium text-slate-700'>Category *</label>
                                <select
                                    name="category_id"
                                    id="category_id"
                                    value={formData.category_id}
                                    onChange={handleInputChange}
                                    className='mt-1 p-3 border border-gray-300 rounded w-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500'
                                    required
                                >
                                    <option value="">Select a category</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className='block text-sm font-medium text-slate-700 mb-2'>Topics</label>
                                <div className='space-y-2'>
                                    {formData.topics.map((topic, index) => (
                                        <div key={index} className='flex items-center space-x-2'>
                                            <span className='px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm'>
                                                {topic}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => removeTopic(index)}
                                                className='text-red-600 hover:text-red-800'
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={addTopic}
                                        className='px-3 py-1 border border-blue-300 text-blue-600 rounded hover:bg-blue-50 text-sm'
                                    >
                                        + Add Topic
                                    </button>
                                </div>
                            </div>

                            <div>
                                <label className='block text-sm font-medium text-slate-700 mb-2'>Tags</label>
                                <div className='space-y-2'>
                                    {formData.tags.map((tag, index) => (
                                        <div key={index} className='flex items-center space-x-2'>
                                            <span className='px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm'>
                                                {tag}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => removeTag(index)}
                                                className='text-red-600 hover:text-red-800'
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={addTag}
                                        className='px-3 py-1 border border-green-300 text-green-600 rounded hover:bg-green-50 text-sm'
                                    >
                                        + Add Tag
                                    </button>
                                </div>
                            </div>

                            <div className='space-y-3'>
                                <div className='flex items-center'>
                                    <input
                                        type="checkbox"
                                        name="is_featured"
                                        id="is_featured"
                                        checked={formData.is_featured}
                                        onChange={handleInputChange}
                                        className='h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded'
                                    />
                                    <label htmlFor="is_featured" className='ml-2 block text-sm text-slate-700'>
                                        Featured Post
                                    </label>
                                </div>

                                <div className='flex items-center'>
                                    <input
                                        type="checkbox"
                                        name="is_member_only"
                                        id="is_member_only"
                                        checked={formData.is_member_only}
                                        onChange={handleInputChange}
                                        className='h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded'
                                    />
                                    <label htmlFor="is_member_only" className='ml-2 block text-sm text-slate-700'>
                                        Member Only
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='mt-8 pt-6 border-t border-gray-200 flex gap-4'>
                        <button
                            type="submit"
                            disabled={saving}
                            className='bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed'
                        >
                            {saving ? 'Updating Post...' : 'Update Post'}
                        </button>
                        <Link
                            href={`/dashboard/posts/${post.id}`}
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
