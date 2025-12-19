import MainLayout from '@/layouts/MainLayout';
import Form from '@/components/Form';
import { reportService } from '@/services/reportService';
import { useRouter } from 'next/router';

export default function NewReport() {
    const router = useRouter();

    const handleSubmit = async (data: any) => {
        try {
            console.log('Submitting report:', data);
            // await reportService.create(data);
            alert('Report submitted successfully!');
            router.push('/dashboard');
        } catch (error) {
            console.error('Failed to submit report', error);
            alert('Failed to submit report');
        }
    };

    return (
        <MainLayout>
            <div className="max-w-2xl mx-auto">
                <h1 className="text-2xl font-bold mb-6">Submit New Report</h1>
                <Form onSubmit={handleSubmit} />
            </div>
        </MainLayout>
    );
}
