export async function getPosts() {
    try {
        console.log('Fetching posts from:', `${process.env.NEXT_PUBLIC_API_URL}/posts`);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts`);
        console.log('Response status:', res.status);
        console.log('Response ok:', res.ok);

        if (!res.ok) {
            throw new Error(`Failed to fetch posts: ${res.status} ${res.statusText}`);
        }

        const data = await res.json();
        console.log('API Response data:', data);

        // Check if data has the expected structure
        if (data.data && data.data.posts) {
            return data.data.posts;
        } else if (Array.isArray(data)) {
            return data;
        } else {
            console.log('Unexpected data structure:', data);
            return [];
        }
    } catch (error) {
        console.error('Error fetching posts:', error);
        return [];
    }
}

export async function getPostById(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/posts/${id}`);
        if (!res.ok) {
            throw new Error(`Failed to fetch post: ${res.status} ${res.statusText}`);
        }

        const data = await res.json();
        return data.data?.post || data.post || data;
    } catch (error) {
        console.error('Error fetching post:', error);
        return null;
    }
}
