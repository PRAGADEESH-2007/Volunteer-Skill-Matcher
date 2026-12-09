import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  FiUsers,
  FiShield,
  FiLayers,
  FiCheckCircle,
  FiActivity,
  FiArrowRight,
  FiBarChart2,
  FiUserCheck,
} from 'react-icons/fi';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  PieChart,
  Pie,
} from 'recharts';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAdminStats = async () => {
      try {
        setLoading(true);
        const res = await api.get('/admin/stats');
        setStats(res.data);
      } catch (err) {
        console.error('Error fetching admin stats', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminStats();
  }, []);

  const categoryChartData = stats?.categoryDistribution
    ? Object.entries(stats.categoryDistribution).map(([name, count]) => ({
        name: name.split(' ')[0], // short name
        fullName: name,
        count,
      }))
    : [];

  const roleChartData = stats?.roleDistribution
    ? Object.entries(stats.roleDistribution).map(([role, count]) => ({
        name: role.replace('ROLE_', ''),
        value: count,
      }))
    : [];

  const PIE_COLORS = ['#10b981', '#0ea5e9', '#6366f1'];

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        {/* Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-brand-blue-900 text-white shadow-xl shadow-slate-900/10 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-300 bg-brand-blue-950/70 px-3 py-1 rounded-full border border-brand-blue-700/40">
              Platform Administration
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
              System Governance & Operations
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-slate-300 max-w-xl">
              Monitor active users, moderate volunteer postings, and ensure security compliance across the platform.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/admin/users"
              className="px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm shadow-md hover:bg-slate-100 transition-all flex items-center gap-1.5"
            >
              <FiUsers className="w-4 h-4 text-brand-blue-600" />
              <span>Manage Users</span>
            </Link>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner text="Aggregating platform telemetry..." />
        ) : (
          <>
            {/* Top Metric Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Users</span>
                  <div className="w-8 h-8 rounded-xl bg-brand-blue-50 text-brand-blue-600 flex items-center justify-center">
                    <FiUsers className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{stats?.totalUsers || 0}</p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {stats?.totalVolunteers || 0} volunteers • {stats?.totalOrganizers || 0} organizers
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Causes Posted</span>
                  <div className="w-8 h-8 rounded-xl bg-brand-green-50 text-brand-green-600 flex items-center justify-center">
                    <FiLayers className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{stats?.totalOpportunities || 0}</p>
                <p className="text-[11px] text-brand-green-700 mt-1 font-medium">
                  {stats?.activeOpportunities || 0} active & published
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Applications</span>
                  <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <FiActivity className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-purple-600">{stats?.totalApplications || 0}</p>
                <p className="text-[11px] text-slate-500 mt-1">Platform submissions</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Matches Placed</span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <FiCheckCircle className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">{stats?.acceptedApplications || 0}</p>
                <p className="text-[11px] text-emerald-700 mt-1 font-medium">Accepted volunteers</p>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
              {/* Category Breakdown Bar Chart */}
              <div className="lg:col-span-8 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Opportunities by Category</h3>
                    <p className="text-xs text-slate-500">Distribution of volunteering domains across the platform</p>
                  </div>
                  <span className="text-xs font-bold text-brand-green-700 bg-brand-green-50 px-2.5 py-0.5 rounded-full">
                    Live Data
                  </span>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={categoryChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} allowDecimals={false} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#ffffff',
                          borderRadius: '12px',
                          border: '1px solid #e2e8f0',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="count" fill="#0ea5e9" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* User Roles Pie Chart */}
              <div className="lg:col-span-4 bg-white p-6 sm:p-7 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">User Role Ratio</h3>
                  <p className="text-xs text-slate-500 mb-4">Volunteers vs NGO Organizers vs Admins</p>

                  <div className="h-48 w-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={roleChartData}
                          cx="50%"
                          cy="50%"
                          innerRadius={45}
                          outerRadius={75}
                          paddingAngle={4}
                          dataKey="value"
                        >
                          {roleChartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-center gap-4 text-xs font-semibold">
                  {roleChartData.map((item, index) => (
                    <div key={item.name} className="flex items-center gap-1.5">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: PIE_COLORS[index % PIE_COLORS.length] }}
                      ></span>
                      <span className="text-slate-600">{item.name} ({item.value})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Action Navigation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Link
                to="/admin/users"
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-brand-blue-400 hover:shadow-md transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-brand-blue-50 text-brand-blue-600 flex items-center justify-center mb-3">
                    <FiUsers className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Manage Registered Users</h3>
                  <p className="text-xs text-slate-500 mt-1">Activate, deactivate, and review user accounts</p>
                </div>
                <FiArrowRight className="w-5 h-5 text-slate-300 group-hover:text-brand-blue-600 transition-colors" />
              </Link>

              <Link
                to="/admin/opportunities"
                className="p-6 rounded-3xl bg-white border border-slate-200 shadow-xs hover:border-brand-green-400 hover:shadow-md transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-brand-green-50 text-brand-green-600 flex items-center justify-center mb-3">
                    <FiShield className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Moderate Opportunities</h3>
                  <p className="text-xs text-slate-500 mt-1">Review, publish, close, or remove postings</p>
                </div>
                <FiArrowRight className="w-5 h-5 text-slate-300 group-hover:text-brand-green-600 transition-colors" />
              </Link>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
