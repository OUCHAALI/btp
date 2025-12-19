import DashboardLayout from '@/layouts/DashboardLayout';
import DashboardTable from '@/components/DashboardTable';
import { projectService } from '@/services/projectService';
import { Project } from '@/types';
import { useEffect, useState } from 'react';

export default function Dashboard() {
    const [projects, setProjects] = useState<Project[]>([]);

    useEffect(() => {
        // Mock data for now since API might not be ready
        const mockProjects: Project[] = [
            { id: '1', title: 'AI Research', description: '...', studentId: 's1', supervisorId: 'sup1', status: 'active', createdAt: '2023-01-01' },
            { id: '2', title: 'Web Dev', description: '...', studentId: 's2', supervisorId: 'sup2', status: 'pending', createdAt: '2023-02-01' },
        ];
        setProjects(mockProjects);

        // Uncomment when API is ready
        // projectService.getAll().then(setProjects).catch(console.error);
    }, []);

    return (
        <DashboardLayout>
            <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
            <DashboardTable projects={projects} />
        </DashboardLayout>
    );
}
