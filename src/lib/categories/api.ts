export async function getCategories() {
    try {
        console.log('Fetching from:', `${process.env.NEXT_PUBLIC_API_URL}/categories`);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`);
        console.log('Response status:', res.status);
        console.log('Response ok:', res.ok);

        if (!res.ok) {
            throw new Error(`Failed to fetch categories: ${res.status} ${res.statusText}`);
        }

        const data = await res.json();
        console.log('API Response data:', data);

        // Check if data has the expected structure
        if (data.allCategories) {
            return data.allCategories;
        } else if (Array.isArray(data)) {
            return data;
        } else {
            console.log('Unexpected data structure:', data);
            return [];
        }
    } catch (error) {
        console.error('Error fetching categories:', error);
        // Return empty array instead of mock data
        return [];
    }
}

export async function getCategoryById(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories/${id}`);
        if (!res.ok) {
            throw new Error('Failed to fetch category');
        }
        const data = await res.json();
        return data.category;
    } catch (error) {
        console.error('Error fetching category:', error);
        return null;
    }
}