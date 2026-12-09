import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { FiMail, FiLock, FiArrowRight, FiShield, FiHeart, FiBriefcase } from 'react-icons/fi';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      error('Please enter both email and password');
      return;
    }

    try {
      setLoading(true);
      const authData = await login(email, password);
      success(`Welcome back, ${authData.fullName}!`);

      if (from) {
        navigate(from, { replace: true });
        return;
      }

      if (authData.role === 'ROLE_ADMIN') {
        navigate('/admin/dashboard');
      } else if (authData.role === 'ROLE_ORGANIZER') {
        navigate('/organizer/dashboard');
      } else {
        navigate('/volunteer/dashboard');
      }
    } catch (err) {
      error(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (quickEmail, quickPassword) => {
    setEmail(quickEmail);
    setPassword(quickPassword);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-md w-full space-y-8 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-green-600 to-brand-blue-500 mx-auto flex items-center justify-center text-white shadow-md shadow-brand-green-500/20">
            <FiHeart className="w-6 h-6 fill-current" />
          </div>
          <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Sign In to VolunteerMatch
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-500">
            Access your applications, personalized matches, or NGO dashboard.
          </p>
        </div>

        {/* Quick Fill Demo Credentials */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs">
          <p className="font-bold text-slate-700 mb-2 flex items-center gap-1.5">
            <FiShield className="w-3.5 h-3.5 text-brand-green-600" />
            Quick Demo Accounts (1-Click Fill)
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickLogin('alex@volunteer.org', 'Volunteer@123')}
              className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand-green-400 hover:bg-brand-green-50/50 text-[11px] font-semibold text-slate-700 transition-colors"
            >
              Volunteer
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('greenearth@ngo.org', 'Org@123')}
              className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand-green-400 hover:bg-brand-green-50/50 text-[11px] font-semibold text-slate-700 transition-colors"
            >
              Organizer
            </button>
            <button
              type="button"
              onClick={() => handleQuickLogin('admin@volunteerskill.org', 'Admin@123')}
              className="px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-brand-blue-400 hover:bg-brand-blue-50/50 text-[11px] font-semibold text-slate-700 transition-colors"
            >
              Admin
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <FiMail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Password
            </label>
            <div className="relative">
              <FiLock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 focus:border-transparent transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white text-sm font-bold shadow-md shadow-brand-green-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <FiArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
          Don't have an account yet?{' '}
          <Link to="/register" className="font-bold text-brand-green-700 hover:underline">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
