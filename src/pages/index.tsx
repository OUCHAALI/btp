import MainLayout from '@/layouts/MainLayout';
import Link from 'next/link';

export default function Home() {
    return (
        <MainLayout>
            <div className="text-center py-20">
                <h1 className="text-4xl font-bold mb-4">Welcome to BTP Project Management Portal</h1>
                <p className="text-xl mb-8">Manage your Bachelor Thesis Project efficiently.</p>
                <div className="space-x-4">
                    <Link href="/dashboard" className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
                        Go to Dashboard
                    </Link>
                    <Link href="/reports/new" className="bg-green-600 text-white px-6 py-3 rounded hover:bg-green-700">
                        Submit Report
                    </Link>
                </div>
            </div>
        </MainLayout>
    );
}
