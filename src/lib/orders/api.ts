export async function getOrders() {
    try {
        console.log('Fetching orders from:', `${process.env.NEXT_PUBLIC_API_URL}/orders`);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`);
        console.log('Response status:', res.status);
        console.log('Response ok:', res.ok);

        if (!res.ok) {
            throw new Error(`Failed to fetch orders: ${res.status} ${res.statusText}`);
        }

        const data = await res.json();
        console.log('API Response data:', data);

        // Check if data has the expected structure
        if (data.data && data.data.orders) {
            return data.data.orders;
        } else if (Array.isArray(data)) {
            return data;
        } else {
            console.log('Unexpected data structure:', data);
            return [];
        }
    } catch (error) {
        console.error('Error fetching orders:', error);
        return [];
    }
}

export async function getOrderById(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${id}`);
        if (!res.ok) {
            throw new Error(`Failed to fetch order: ${res.status} ${res.statusText}`);
        }

        const data = await res.json();
        return data.data?.order || data.order || data;
    } catch (error) {
        console.error('Error fetching order:', error);
        return null;
    }
}
