export async function getUsers() {
    try {
        console.log('Fetching users from:', `${process.env.NEXT_PUBLIC_API_URL}/users`);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users`);
        console.log('Response status:', res.status);
        console.log('Response ok:', res.ok);

        if (!res.ok) {
            throw new Error(`Failed to fetch users: ${res.status} ${res.statusText}`);
        }

        const data = await res.json();
        console.log('API Response data:', data);

        // Check if data has the expected structure
        if (data.data && data.data.users) {
            return data.data.users;
        } else if (Array.isArray(data)) {
            return data;
        } else {
            console.log('Unexpected data structure:', data);
            return [];
        }
    } catch (error) {
        console.error('Error fetching users:', error);
        return [];
    }
}

export async function getUserById(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/${id}`);
        if (!res.ok) {
            throw new Error(`Failed to fetch user: ${res.status} ${res.statusText}`);
        }

        const data = await res.json();
        return data.data?.user || data.user || data;
    } catch (error) {
        console.error('Error fetching user:', error);
        return null;
    }
}
