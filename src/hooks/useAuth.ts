import { useState, useEffect } from 'react';
import { authService } from '@/services/authService';
import { User } from '@/types';

export const useAuth = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadUser = async () => {
            try {
                const userData = await authService.getCurrentUser();
                setUser(userData);
            } catch (error) {
                console.error('Failed to load user', error);
            } finally {
                setLoading(false);
            }
        };

        loadUser();
    }, []);

    return { user, loading };
};
