export interface User {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'student' | 'supervisor';
}

export interface Project {
    id: string;
    title: string;
    description: string;
    studentId: string;
    supervisorId: string;
    status: 'active' | 'completed' | 'pending';
    createdAt: string;
}

export interface Report {
    id: string;
    projectId: string;
    title: string;
    content: string;
    submittedAt: string;
    status: 'submitted' | 'reviewed';
}
