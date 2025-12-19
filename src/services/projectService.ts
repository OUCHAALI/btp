import { fetcher } from '@/utils/apiHelpers';
import { Project } from '@/types';

export const projectService = {
    getAll: async (): Promise<Project[]> => {
        return fetcher('/projects');
    },
    getById: async (id: string): Promise<Project> => {
        return fetcher(`/projects/${id}`);
    },
    create: async (data: Partial<Project>): Promise<Project> => {
        return fetcher('/projects', {
            method: 'POST',
            body: JSON.stringify(data),
        });
    },
};
