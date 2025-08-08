import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line } from 'recharts';
import { useTransactions } from '../../hooks/useTransactions';
import Card from '../../components/UI/Card';
import Input from '../../components/UI/Input';
import LoadingSpinner from '../../components/UI/LoadingSpinner';
import AnimatedCounter from '../../components/UI/AnimatedCounter';
import { TrendingUp, TrendingDown, DollarSign, Calendar, Award, AlertTriangle } from 'lucide-react';

const ReportsPage: React.FC = () => {
  const { transactions, isLoading } = useTransactions();
  const [dateRange, setDateRange] = useState({
    startDate: '2024-01-01',
    endDate: '2024-12-31',
  });

  // Filter transactions by date range
  const filteredTransactions = transactions.filter(t => {
    const transactionDate = new Date(t.date);
    const start = new Date(dateRange.startDate);
    const end = new Date(dateRange.endDate);
    return transactionDate >= start && transactionDate <= end;
  });

  // Calculate metrics
  const totalIncome = filteredTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = filteredTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const netProfit = totalIncome - totalExpenses;
  const profitMargin = totalIncome > 0 ? ((netProfit / totalIncome) * 100) : 0;

  // Find highest income and expense
  const incomeTransactions = filteredTransactions.filter(t => t.type === 'income');
  const expenseTransactions = filteredTransactions.filter(t => t.type === 'expense');
  
  const highestIncome = incomeTransactions.reduce((max, t) => 
    t.amount > max.amount ? t : max, 
    incomeTransactions[0] || { amount: 0, name: 'No income' }
  );

  const highestExpense = expenseTransactions.reduce((max, t) => 
    t.amount > max.amount ? t : max, 
    expenseTransactions[0] || { amount: 0, name: 'No expenses' }
  );

  // Prepare chart data
  const monthlyData = Array.from({ length: 12 }, (_, i) => {
    const month = new Date(2024, i, 1).toLocaleString('default', { month: 'short' });
    const monthlyTransactions = filteredTransactions.filter(t => {
      const transactionMonth = new Date(t.date).getMonth();
      return transactionMonth === i;
    });

    const income = monthlyTransactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenses = monthlyTransactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    return { month, income, expenses, profit: income - expenses };
  });

  const pieData = [
    { name: 'Income', value: totalIncome, color: '#10B981' },
    { name: 'Expenses', value: totalExpenses, color: '#EF4444' },
  ];

  const COLORS = ['#10B981', '#EF4444'];

  return (
    <div className="p-6 space-y-6">
      {/* Header with gradient background */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 rounded-2xl p-8 text-white">
        <div>
          <h1 className="text-4xl font-bold mb-2">Financial Reports</h1>
          <p className="text-emerald-100 text-lg">Analyze your financial performance with detailed insights</p>
        </div>
      </div>

      {/* Date Range Filter */}
      <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-gray-50 text-black">
        <div className="flex items-center space-x-4">
          <Calendar className="w-5 h-5 text-black" />
          <Input
            label="Start Date"
            type="date"
            value={dateRange.startDate}
            onChange={(e) => setDateRange(prev => ({ ...prev, startDate: e.target.value }))}
          />
          <Input
            label="End Date"
            type="date"
            value={dateRange.endDate}
            onChange={(e) => setDateRange(prev => ({ ...prev, endDate: e.target.value }))}
          />
        </div>
      </Card>

      {/* Summary Cards */}
      {isLoading ? (
        <div className="flex items-center justify-center py-12">
          <LoadingSpinner size="lg" className="text-emerald-600" />
          <span className="ml-3 text-black">Loading financial data...</span>
        </div>
      ) : (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100">Total Income</p>
              <p className="text-3xl font-bold">
                <AnimatedCounter value={totalIncome} useCurrency />
              </p>
            </div>
            <div className="w-12 h-12 bg-green-400/30 rounded-full flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-100" />
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100">Total Expenses</p>
              <p className="text-3xl font-bold">
                <AnimatedCounter value={totalExpenses} useCurrency />
              </p>
            </div>
            <div className="w-12 h-12 bg-red-400/30 rounded-full flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-red-100" />
            </div>
          </div>
        </Card>

        <Card className={`bg-gradient-to-br ${netProfit >= 0 ? 'from-blue-500 to-blue-600' : 'from-orange-500 to-orange-600'} text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={netProfit >= 0 ? 'text-blue-100' : 'text-orange-100'}>Net Profit</p>
              <p className="text-3xl font-bold">
                <AnimatedCounter value={netProfit} useCurrency />
              </p>
            </div>
            <div className={`w-12 h-12 ${netProfit >= 0 ? 'bg-blue-400/30' : 'bg-orange-400/30'} rounded-full flex items-center justify-center`}>
              <DollarSign className={`w-6 h-6 ${netProfit >= 0 ? 'text-blue-100' : 'text-orange-100'}`} />
            </div>
          </div>
        </Card>

        <Card className={`bg-gradient-to-br ${profitMargin >= 0 ? 'from-purple-500 to-purple-600' : 'from-gray-500 to-gray-600'} text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={profitMargin >= 0 ? 'text-purple-100' : 'text-gray-100'}>Profit Margin</p>
              <p className="text-3xl font-bold">
                <AnimatedCounter value={Math.round(profitMargin * 10) / 10} suffix="%" />
              </p>
            </div>
            <div className={`w-12 h-12 ${profitMargin >= 0 ? 'bg-purple-400/30' : 'bg-gray-400/30'} rounded-full flex items-center justify-center`}>
              <TrendingUp className={`w-6 h-6 ${profitMargin >= 0 ? 'text-purple-100' : 'text-gray-100'}`} />
            </div>
          </div>
        </Card>
      </div>
      )}

      {/* Highlights */}
      {!isLoading && (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-green-50">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Highest Income</h3>
              <p className="text-2xl font-bold text-green-600">${highestIncome.amount.toLocaleString()}</p>
              <p className="text-sm text-gray-600">{highestIncome.name}</p>
            </div>
          </div>
        </Card>

        <Card className="shadow-lg border-0 bg-gradient-to-br from-white to-red-50">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-200 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Highest Expense</h3>
              <p className="text-2xl font-bold text-red-600">${highestExpense.amount.toLocaleString()}</p>
              <p className="text-sm text-gray-600">{highestExpense.name}</p>
            </div>
          </div>
        </Card>
      </div>
      )}

      {/* Charts */}
      {!isLoading && (
      <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border-0">
          <h3 className="text-lg font-semibold text-white mb-4">Monthly Income vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [
                  `$${Number(value).toLocaleString()}`, 
                  name.charAt(0).toUpperCase() + name.slice(1)
                ]}
              />
              <Bar dataKey="income" fill="#10B981" name="income" />
              <Bar dataKey="expenses" fill="#EF4444" name="expenses" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="shadow-lg border-0">
          <h3 className="text-lg font-semibold text-white mb-4">Income vs Expenses Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="shadow-lg border-0">
        <h3 className="text-lg font-semibold text-white mb-4">Profit Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
            <Line 
              type="monotone" 
              dataKey="profit" 
              stroke="#3B82F6" 
              strokeWidth={3}
              dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>
      </>
      )}
    </div>
  );
};

export default ReportsPage;