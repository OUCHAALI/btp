import { fetcher } from '@/utils/apiHelpers';
import { User } from '@/types';

export const authService = {
    login: async (credentials: any): Promise<{ user: User; token: string }> => {
        return fetcher('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials),
        });
    },
    logout: async () => {
        // Handle logout logic
    },
    getCurrentUser: async (): Promise<User> => {
        return fetcher('/auth/me');
    },
};
