import React from 'react';
import MainLayout from './MainLayout';

interface DashboardLayoutProps {
    children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
    return (
        <MainLayout>
            <div className="flex">
                <aside className="w-64 bg-gray-50 p-4 hidden md:block">
                    <h2 className="font-bold mb-4">Sidebar</h2>
                    <ul>
                        <li className="mb-2"><a href="/dashboard" className="text-blue-600">Overview</a></li>
                        <li className="mb-2"><a href="/dashboard/settings" className="text-blue-600">Settings</a></li>
                    </ul>
                </aside>
                <div className="flex-grow p-4">
                    {children}
                </div>
            </div>
        </MainLayout>
    );
};

export default DashboardLayout;
