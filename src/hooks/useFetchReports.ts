import { useState, useEffect } from 'react';
import { reportService } from '@/services/reportService';
import { Report } from '@/types';

export const useFetchReports = () => {
    const [reports, setReports] = useState<Report[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                const data = await reportService.getAll();
                setReports(data);
            } catch (err) {
                setError(err as Error);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    return { reports, loading, error };
};
