export interface OrderItem {
    id: string;
    product_id: string;
    product_name: string;
    quantity: number;
    unit_price: number;
    total_price: number;
}

export interface Order {
    id: string;
    order_number: string;
    customer_id: string;
    customer_name: string;
    customer_email: string;
    customer_phone?: string;
    customer_address?: string;
    items: OrderItem[];
    subtotal: number;
    tax_amount: number;
    shipping_amount: number;
    total_amount: number;
    status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
    payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
    payment_method?: string;
    shipping_method?: string;
    tracking_number?: string;
    notes?: string;
    created_at: string;
    updated_at: string;
    shipped_at?: string;
    delivered_at?: string;
}
