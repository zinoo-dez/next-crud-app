export interface Topic {
    id: string;
    name: string;
    slug: string;
}

export interface Category {
    id: string;
    name: string;
    slug: string;
}

export interface Author {
    id: string;
    username: string;
    name: string;
    profile_image: string;
    job_title: string;
    bio: string;
}

export interface Tag {
    id: string;
    name: string;
    slug: string;
}

export interface Post {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    reading_time: number;
    cover_image?: string;
    published_at: string;
    claps_count: number;
    responses_count: number;
    reads_count: number;
    is_featured: boolean;
    is_member_only: boolean;
    topics: Topic[];
    category: Category;
    author: Author;
    tags: Tag[];
}
