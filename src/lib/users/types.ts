export interface User {
    id: string;
    username: string;
    email: string;
    name: string;
    profile_image?: string;
    job_title?: string;
    bio?: string;
    phone?: string;
    address?: string;
    is_active: boolean;
    role: 'admin' | 'user' | 'moderator';
    created_at: string;
    updated_at: string;
    last_login?: string;
}
