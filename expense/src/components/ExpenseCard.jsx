import { FiEdit2, FiTrash2, FiCalendar } from 'react-icons/fi';

const ExpenseCard = ({ expense, onEdit, onDelete }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getCategoryColor = (category) => {
    const colors = {
      Food: 'from-red-400 to-red-600',
      Travel: 'from-blue-400 to-blue-600',
      Shopping: 'from-purple-400 to-purple-600',
      Tools: 'from-gray-400 to-gray-600',
      Transport: 'from-green-400 to-green-600',
      Rent: 'from-yellow-400 to-yellow-600',
      Utilities: 'from-indigo-400 to-indigo-600',
      Subscriptions: 'from-pink-400 to-pink-600',
      Education: 'from-orange-400 to-orange-600',
      Other: 'from-teal-400 to-teal-600'
    };
    return colors[category] || 'from-gray-400 to-gray-600';
  };

  const getTypeColor = (type) => {
    return type === 'Need'
      ? 'from-green-400 to-emerald-600'
      : 'from-orange-400 to-amber-600';
  };

  return (
    <div className="glass-white rounded-2xl p-6 shadow-lg card-hover animate-fadeIn group">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-900 group-hover:gradient-text transition-all">
          {expense.title}
        </h3>
        <div className="text-right">
          <div className="text-2xl font-bold bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
            ${expense.amount.toFixed(2)}
          </div>
        </div>
      </div>

      {/* Badges */}
      <div className="flex flex-wrap gap-2 mb-4">
        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getCategoryColor(expense.category)} shadow-md`}>
          {expense.category}
        </span>
        <span className={`px-3 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${getTypeColor(expense.type)} shadow-md`}>
          {expense.type}
        </span>
      </div>

      {/* Date */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <FiCalendar className="w-4 h-4" />
        <span>{formatDate(expense.date)}</span>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => onEdit(expense)}
          className="flex-1 bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white py-2.5 px-4 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2"
        >
          <FiEdit2 className="w-4 h-4" />
          Edit
        </button>
        <button
          onClick={() => onDelete(expense._id)}
          className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white py-2.5 px-4 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2"
        >
          <FiTrash2 className="w-4 h-4" />
          Delete
        </button>
      </div>
    </div>
  );
};

export default ExpenseCard;