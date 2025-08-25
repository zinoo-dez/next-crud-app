// all products
export async function getProducts() {
    try {
        console.log('Fetching products from:', `${process.env.NEXT_PUBLIC_API_URL}/products`);
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);
        console.log('Response status:', res.status);
        console.log('Response ok:', res.ok);
        
        if (!res.ok) {
            throw new Error(`Failed to fetch products: ${res.status} ${res.statusText}`);
        }
        
        const data = await res.json();
        console.log('API Response data products:', data.data.products);
        
        // Check if data has the expected structure
        if (data.data.products) {
            return data.data.products;
        } else if (Array.isArray(data)) {
            return data;
        } else {
            console.log('Unexpected data structure:', data);
            return [];
        }
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
}

export async function getProductById(id: string) {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`);
        if (!res.ok) {
            throw new Error(`Failed to fetch product: ${res.status} ${res.statusText}`);
        }
        
        const data = await res.json();
        console.log('API Response data Single product:', data.product);
        return data.product;
    } catch (error) {
        console.error('Error fetching product:', error);
        return null;
    }
}
