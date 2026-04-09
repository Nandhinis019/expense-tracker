import { Link } from 'react-router-dom';
import { FiTrendingUp, FiDollarSign, FiFilter, FiArrowRight } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="min-h-screen animated-gradient relative overflow-hidden">
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/30 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/30 rounded-full blur-3xl animate-float delay-300" />
      <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500/20 rounded-full blur-3xl animate-float delay-500" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Track Your Expenses
            <span className="block mt-2 gradient-text-warm">Effortlessly</span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light">
            Take control of your finances with our beautiful and intuitive expense tracker.
            Monitor spending, visualize patterns, and make smarter financial decisions.
          </p>

          <div className="mt-12 flex flex-col sm:flex-row gap-6 justify-center animate-slideUp delay-200">
            <Link
              to="/register"
              className="group btn-glass flex items-center justify-center gap-2 text-lg"
            >
              Get Started Free
              <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/login"
              className="glass-white text-gray-800 font-semibold py-3 px-8 rounded-lg text-lg transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-24 grid md:grid-cols-3 gap-8">
          <div className="glass-white p-8 rounded-2xl shadow-xl card-hover animate-fadeIn delay-300">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 animate-float">
              <FiTrendingUp className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Track Expenses</h3>
            <p className="text-gray-600 leading-relaxed">
              Easily record and categorize all your expenses in one beautiful, intuitive interface.
            </p>
          </div>

          <div className="glass-white p-8 rounded-2xl shadow-xl card-hover animate-fadeIn delay-400">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 animate-float delay-200">
              <FiDollarSign className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Budget Analysis</h3>
            <p className="text-gray-600 leading-relaxed">
              Visualize your spending patterns with interactive charts and distinguish between needs and wants.
            </p>
          </div>

          <div className="glass-white p-8 rounded-2xl shadow-xl card-hover animate-fadeIn delay-500">
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 animate-float delay-400">
              <FiFilter className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Smart Filters</h3>
            <p className="text-gray-600 leading-relaxed">
              Filter and search your expenses by category, date, amount, and type with powerful tools.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-24 glass-white rounded-3xl p-12 shadow-2xl animate-fadeIn delay-300">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold gradient-text mb-2">10K+</div>
              <div className="text-gray-600 font-medium">Active Users</div>
            </div>
            <div>
              <div className="text-5xl font-bold gradient-text mb-2">$2M+</div>
              <div className="text-gray-600 font-medium">Expenses Tracked</div>
            </div>
            <div>
              <div className="text-5xl font-bold gradient-text mb-2">99%</div>
              <div className="text-gray-600 font-medium">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;