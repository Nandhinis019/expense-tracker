import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiPlus, FiX, FiFilter, FiTrendingUp, FiDollarSign, FiShoppingBag, FiLayers } from 'react-icons/fi';
import ExpenseCard from '../components/ExpenseCard';
import FilterBar from '../components/ExpenseForm';
import ChartSection from '../components/ChartSection';
import Toast from '../components/Toast';

const Dashboard = () => {
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [toast, setToast] = useState(null);
  const [filters, setFilters] = useState({
    category: '',
    type: '',
    dateFrom: '',
    dateTo: ''
  });

  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    category: '',
    type: '',
    date: ''
  });

  const navigate = useNavigate();
  const userEmail = localStorage.getItem('userEmail');

  const categories = ['Food', 'Travel', 'Shopping', 'Tools', 'Transport', 'Rent', 'Utilities', 'Subscriptions', 'Education', 'Other'];

  useEffect(() => {
    if (!userEmail) {
      navigate('/login');
      return;
    }
    fetchExpenses();
  }, [userEmail, navigate]);

  useEffect(() => {
    applyFilters();
  }, [expenses, filters]);

  const fetchExpenses = async () => {
    try {
      const response = await fetch(`https://expensetracker-backend-na5h.onrender.com/api/expenses?user=${userEmail}`);
      const data = await response.json();

      if (data.success) {
        setExpenses(data.expenses);
      } else {
        showToast('Failed to fetch expenses', 'error');
      }
    } catch (error) {
      showToast('Network error. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...expenses];

    if (filters.category) {
      filtered = filtered.filter(expense => expense.category === filters.category);
    }

    if (filters.type) {
      filtered = filtered.filter(expense => expense.type === filters.type);
    }

    if (filters.dateFrom) {
      filtered = filtered.filter(expense => new Date(expense.date) >= new Date(filters.dateFrom));
    }

    if (filters.dateTo) {
      filtered = filtered.filter(expense => new Date(expense.date) <= new Date(filters.dateTo));
    }

    setFilteredExpenses(filtered);
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      type: '',
      dateFrom: '',
      dateTo: ''
    });
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const expenseData = {
      ...formData,
      amount: parseFloat(formData.amount),
      userEmail
    };

    try {
      let response;
      if (editingExpense) {
        response = await fetch(`https://expensetracker-backend-na5h.onrender.com/api/expenses/${editingExpense._id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(expenseData),
        });
      } else {
        response = await fetch('https://expensetracker-backend-na5h.onrender.com/api/expenses', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(expenseData),
        });
      }

      const data = await response.json();

      if (data.success) {
        showToast(editingExpense ? 'Expense updated successfully!' : 'Expense added successfully!', 'success');
        fetchExpenses();
        resetForm();
      } else {
        showToast(data.message || 'Operation failed', 'error');
      }
    } catch (error) {
      showToast('Network error. Please try again.', 'error');
    }
  };

  const handleEdit = (expense) => {
    setEditingExpense(expense);
    setFormData({
      title: expense.title,
      amount: expense.amount.toString(),
      category: expense.category,
      type: expense.type,
      date: expense.date.split('T')[0]
    });
    setShowAddForm(true);
  };

  const handleDelete = async (expenseId) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) {
      return;
    }

    try {
      const response = await fetch(`https://expensetracker-backend-na5h.onrender.com/api/expenses/${expenseId}`, {
        method: 'DELETE',
      });

      const data = await response.json();

      if (data.success) {
        showToast('Expense deleted successfully!', 'success');
        fetchExpenses();
      } else {
        showToast(data.message || 'Delete failed', 'error');
      }
    } catch (error) {
      showToast('Network error. Please try again.', 'error');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      amount: '',
      category: '',
      type: '',
      date: ''
    });
    setShowAddForm(false);
    setEditingExpense(null);
  };

  const showToast = (message, type) => {
    setToast({ message, type });
  };

  const calculateSummary = () => {
    const total = filteredExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const needsTotal = filteredExpenses.filter(e => e.type === 'Need').reduce((sum, expense) => sum + expense.amount, 0);
    const wantsTotal = filteredExpenses.filter(e => e.type === 'Want').reduce((sum, expense) => sum + expense.amount, 0);

    return {
      total,
      needsTotal,
      wantsTotal,
      needsPercentage: total > 0 ? ((needsTotal / total) * 100).toFixed(1) : 0,
      wantsPercentage: total > 0 ? ((wantsTotal / total) * 100).toFixed(1) : 0
    };
  };

  const summary = calculateSummary();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-xl text-gray-600">Loading your expenses...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8">
      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-4xl font-bold gradient-text mb-2">Expense Dashboard</h1>
          <p className="text-gray-600">Welcome back, {userEmail.split('@')[0]}! 👋</p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="glass-white p-6 rounded-2xl shadow-lg card-hover animate-fadeIn">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Spending</h3>
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl">
                <FiDollarSign className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              ${summary.total.toFixed(2)}
            </p>
          </div>

          <div className="glass-white p-6 rounded-2xl shadow-lg card-hover animate-fadeIn delay-100">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Needs</h3>
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl">
                <FiShoppingBag className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              ${summary.needsTotal.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500 mt-1">{summary.needsPercentage}% of total</p>
          </div>

          <div className="glass-white p-6 rounded-2xl shadow-lg card-hover animate-fadeIn delay-200">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Wants</h3>
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-3 rounded-xl">
                <FiTrendingUp className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
              ${summary.wantsTotal.toFixed(2)}
            </p>
            <p className="text-xs text-gray-500 mt-1">{summary.wantsPercentage}% of total</p>
          </div>

          <div className="glass-white p-6 rounded-2xl shadow-lg card-hover animate-fadeIn delay-300">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">Total Expenses</h3>
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-3 rounded-xl">
                <FiLayers className="w-5 h-5 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {filteredExpenses.length}
            </p>
          </div>
        </div>

        {/* Charts */}
        <ChartSection expenses={filteredExpenses} />

        {/* Add Expense Button */}
        <div className="mb-6 animate-fadeIn delay-400">
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="btn-primary flex items-center gap-2"
          >
            {showAddForm ? <FiX className="w-5 h-5" /> : <FiPlus className="w-5 h-5" />}
            {showAddForm ? 'Cancel' : 'Add New Expense'}
          </button>
        </div>

        {/* Add/Edit Expense Form */}
        {showAddForm && (
          <div className="glass-white rounded-2xl shadow-xl p-8 mb-8 animate-slideDown">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {editingExpense ? 'Edit Expense' : 'Add New Expense'}
            </h3>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  required
                  value={formData.title}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder="Expense title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Amount
                </label>
                <input
                  type="number"
                  name="amount"
                  required
                  min="0"
                  step="0.01"
                  value={formData.amount}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder="0.00"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category
                </label>
                <select
                  name="category"
                  required
                  value={formData.category}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                >
                  <option value="">Select Category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Type
                </label>
                <select
                  name="type"
                  required
                  value={formData.type}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                >
                  <option value="">Select Type</option>
                  <option value="Need">Need</option>
                  <option value="Want">Want</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleFormChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                />
              </div>

              <div className="flex gap-3 items-end">
                <button
                  type="submit"
                  className="flex-1 btn-primary"
                >
                  {editingExpense ? 'Update Expense' : 'Add Expense'}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-3 px-6 rounded-lg font-medium transition-all duration-300 hover:scale-105"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Filter Bar */}
        <FilterBar
          filters={filters}
          onFilterChange={handleFilterChange}
          onClearFilters={clearFilters}
        />

        {/* Expenses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map((expense, index) => (
              <div key={expense._id} style={{ animationDelay: `${index * 50}ms` }}>
                <ExpenseCard
                  expense={expense}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-20 animate-fadeIn">
              <div className="glass-white rounded-3xl p-12 max-w-md mx-auto">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-gray-500 text-lg mb-6">No expenses found</p>
                {!showAddForm && (
                  <button
                    onClick={() => setShowAddForm(true)}
                    className="btn-primary"
                  >
                    Add Your First Expense
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;