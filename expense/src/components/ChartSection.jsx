import { LineChart, Line, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FiTrendingUp, FiPieChart, FiBarChart2 } from 'react-icons/fi';

const ChartSection = ({ expenses }) => {
    // Prepare data for spending trend (last 7 days)
    const getTrendData = () => {
        const last7Days = [];
        const today = new Date();

        for (let i = 6; i >= 0; i--) {
            const date = new Date(today);
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];

            const dayExpenses = expenses.filter(exp =>
                exp.date.split('T')[0] === dateStr
            );

            const total = dayExpenses.reduce((sum, exp) => sum + exp.amount, 0);

            last7Days.push({
                date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                amount: total
            });
        }

        return last7Days;
    };

    // Prepare data for category breakdown
    const getCategoryData = () => {
        const categoryTotals = {};

        expenses.forEach(exp => {
            if (!categoryTotals[exp.category]) {
                categoryTotals[exp.category] = 0;
            }
            categoryTotals[exp.category] += exp.amount;
        });

        return Object.entries(categoryTotals).map(([name, value]) => ({
            name,
            value: parseFloat(value.toFixed(2))
        }));
    };

    // Prepare data for needs vs wants
    const getNeedsWantsData = () => {
        const needsTotal = expenses
            .filter(exp => exp.type === 'Need')
            .reduce((sum, exp) => sum + exp.amount, 0);

        const wantsTotal = expenses
            .filter(exp => exp.type === 'Want')
            .reduce((sum, exp) => sum + exp.amount, 0);

        return [
            { name: 'Needs', amount: parseFloat(needsTotal.toFixed(2)) },
            { name: 'Wants', amount: parseFloat(wantsTotal.toFixed(2)) }
        ];
    };

    const trendData = getTrendData();
    const categoryData = getCategoryData();
    const needsWantsData = getNeedsWantsData();

    const COLORS = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6', '#ef4444', '#14b8a6', '#f97316', '#84cc16'];

    if (expenses.length === 0) {
        return null;
    }

    return (
        <div className="mb-8 space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                <FiTrendingUp className="text-indigo-600" />
                Spending Analytics
            </h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Spending Trend Chart */}
                <div className="glass-white rounded-2xl p-6 shadow-lg animate-fadeIn">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <FiTrendingUp className="text-blue-600" />
                        7-Day Spending Trend
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={trendData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis dataKey="date" stroke="#6b7280" style={{ fontSize: '12px' }} />
                            <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                    border: 'none',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="amount"
                                stroke="#6366f1"
                                strokeWidth={3}
                                dot={{ fill: '#6366f1', r: 4 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Needs vs Wants Chart */}
                <div className="glass-white rounded-2xl p-6 shadow-lg animate-fadeIn delay-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                        <FiBarChart2 className="text-green-600" />
                        Needs vs Wants
                    </h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={needsWantsData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                            <XAxis dataKey="name" stroke="#6b7280" style={{ fontSize: '12px' }} />
                            <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                    border: 'none',
                                    borderRadius: '8px',
                                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                                }}
                            />
                            <Bar dataKey="amount" fill="#10b981" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Category Breakdown Chart */}
                {categoryData.length > 0 && (
                    <div className="glass-white rounded-2xl p-6 shadow-lg lg:col-span-2 animate-fadeIn delay-200">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                            <FiPieChart className="text-purple-600" />
                            Category Breakdown
                        </h3>
                        <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                            <ResponsiveContainer width="100%" height={300} className="max-w-md">
                                <PieChart>
                                    <Pie
                                        data={categoryData}
                                        cx="50%"
                                        cy="50%"
                                        labelLine={false}
                                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                        outerRadius={100}
                                        fill="#8884d8"
                                        dataKey="value"
                                    >
                                        {categoryData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                                            border: 'none',
                                            borderRadius: '8px',
                                            boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                                        }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>

                            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                                {categoryData.map((entry, index) => (
                                    <div key={entry.name} className="flex items-center gap-2">
                                        <div
                                            className="w-4 h-4 rounded-full"
                                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                        />
                                        <span className="text-sm text-gray-700 font-medium">
                                            {entry.name}: ${entry.value}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ChartSection;
