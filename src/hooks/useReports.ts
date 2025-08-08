import { useState, useEffect } from 'react';
import { Report } from '../types';
import { mockApi } from '../services/mockApi';
import toast from 'react-hot-toast';

export const useReports = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const fetchReports = async () => {
    setIsLoading(true);
    try {
      const data = await mockApi.getReports();
      setReports(data);
    } catch (error) {
      toast.error('Failed to fetch reports');
    } finally {
      setIsLoading(false);
    }
  };

  const createReport = async (data: { title: string; type: 'pdf' | 'text'; content?: string }) => {
    setIsCreating(true);
    try {
      const newReport = await mockApi.createReport(data);
      setReports(prev => [newReport, ...prev]);
      toast.success('Report uploaded successfully!');
      return newReport;
    } catch (error) {
      toast.error('Failed to upload report');
      throw error;
    } finally {
      setIsCreating(false);
    }
  };

  const deleteReport = async (id: string) => {
    try {
      await mockApi.deleteReport(id);
      setReports(prev => prev.filter(r => r.id !== id));
      toast.success('Report deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete report');
    }
  };

  useEffect(() => {
    fetchReports();
  }, []);

  return {
    reports,
    isLoading,
    isCreating,
    createReport,
    deleteReport,
    refetch: fetchReports,
  };
};