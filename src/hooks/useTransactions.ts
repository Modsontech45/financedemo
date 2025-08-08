import { useState, useEffect } from 'react';
import { Transaction, TransactionFormData } from '../types';
import { mockApi } from '../services/mockApi';
import toast from 'react-hot-toast';

export const useTransactions = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const fetchTransactions = async () => {
    setIsLoading(true);
    try {
      const data = await mockApi.getTransactions();
      setTransactions(data);
    } catch (error) {
      toast.error('Failed to fetch transactions');
    } finally {
      setIsLoading(false);
    }
  };

  const createTransaction = async (data: TransactionFormData) => {
    setIsCreating(true);
    try {
      const newTransaction = await mockApi.createTransaction(data);
      setTransactions(prev => [newTransaction, ...prev]);
      toast.success(`${data.type === 'income' ? 'Income' : 'Expense'} added successfully!`);
      return newTransaction;
    } catch (error) {
      toast.error('Failed to create transaction');
      throw error;
    } finally {
      setIsCreating(false);
    }
  };

  const deleteTransaction = async (id: string) => {
    try {
      await mockApi.deleteTransaction(id);
      setTransactions(prev => prev.filter(t => t.id !== id));
      toast.success('Transaction deleted successfully!');
    } catch (error) {
      toast.error('Failed to delete transaction');
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return {
    transactions,
    isLoading,
    isCreating,
    createTransaction,
    deleteTransaction,
    refetch: fetchTransactions,
  };
};