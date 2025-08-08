import { useState, useEffect } from 'react';
import { User } from '../types';
import { mockApi } from '../services/mockApi';
import toast from 'react-hot-toast';

export const useMembers = () => {
  const [members, setMembers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isInviting, setIsInviting] = useState(false);

  const fetchMembers = async () => {
    setIsLoading(true);
    try {
      const data = await mockApi.getMembers();
      setMembers(data);
    } catch (error) {
      toast.error('Failed to fetch members');
    } finally {
      setIsLoading(false);
    }
  };

  const inviteMember = async (email: string) => {
    setIsInviting(true);
    try {
      await mockApi.inviteMember(email);
      toast.success(`Invitation sent to ${email}`);
    } catch (error: any) {
      toast.error(error.message || 'Failed to send invitation');
      throw error;
    } finally {
      setIsInviting(false);
    }
  };

  const removeMember = async (id: string) => {
    try {
      await mockApi.removeMember(id);
      setMembers(prev => prev.filter(m => m.id !== id));
      toast.success('Member removed successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to remove member');
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  return {
    members,
    isLoading,
    isInviting,
    inviteMember,
    removeMember,
    refetch: fetchMembers,
  };
};