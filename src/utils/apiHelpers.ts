import config from '../../config';

export const fetcher = async (url: string, options: RequestInit = {}) => {
    const res = await fetch(`${config.apiBaseUrl}${url}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    if (!res.ok) {
        throw new Error('API Error');
    }

    return res.json();
};
