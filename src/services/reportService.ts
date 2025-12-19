import { fetcher } from '@/utils/apiHelpers';
import { Report } from '@/types';

export const reportService = {
    getAll: async (): Promise<Report[]> => {
        return fetcher('/reports');
    },
    create: async (data: Partial<Report>): Promise<Report> => {
        return fetcher('/reports', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
};
