import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import MatchBadge from '../components/MatchBadge';
import {
  FiBriefcase,
  FiUsers,
  FiCheckCircle,
  FiClock,
  FiPlusCircle,
  FiArrowRight,
  FiLayers,
} from 'react-icons/fi';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from 'recharts';

const OrganizerDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentApplicants, setRecentApplicants] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrganizerData = async () => {
      try {
        setLoading(true);
        const [statsRes, oppsRes, appsRes] = await Promise.all([
          api.get('/organizer/stats'),
          api.get('/organizer/opportunities'),
          api.get('/organizer/applicants'),
        ]);
        setStats(statsRes.data);
        setOpportunities(oppsRes.data);
        setRecentApplicants(appsRes.data.slice(0, 5));
      } catch (err) {
        console.error('Error fetching organizer data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrganizerData();
  }, []);

  const chartData = stats?.statusBreakdown
    ? [
        { name: 'Pending', count: stats.statusBreakdown.PENDING || 0, color: '#f59e0b' },
        { name: 'Accepted', count: stats.statusBreakdown.ACCEPTED || 0, color: '#10b981' },
        { name: 'Rejected', count: stats.statusBreakdown.REJECTED || 0, color: '#f43f5e' },
        { name: 'Withdrawn', count: stats.statusBreakdown.WITHDRAWN || 0, color: '#94a3b8' },
      ]
    : [];

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        {/* Welcome Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-brand-blue-700 via-brand-blue-800 to-slate-900 text-white shadow-lg shadow-brand-blue-900/10 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-200 bg-brand-blue-900/60 px-3 py-1 rounded-full border border-brand-blue-500/30">
              Organizer Operations Center
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
              {user?.orgName || 'Community Organizer'}
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-brand-blue-100 max-w-xl">
              Publish volunteer opportunities, review applications, and coordinate team members.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/organizer/create-opportunity"
              className="px-4 py-2.5 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-xs sm:text-sm shadow-md shadow-brand-green-500/20 transition-all flex items-center gap-1.5"
            >
              <FiPlusCircle className="w-4 h-4" />
              <span>Post New Cause</span>
            </Link>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading organizer analytics..." />
        ) : (
          <>
            {/* Metric Cards Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Active Causes</span>
                  <div className="w-8 h-8 rounded-xl bg-brand-green-50 text-brand-green-600 flex items-center justify-center">
                    <FiLayers className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{stats?.activeOpportunities || 0}</p>
                <p className="text-[11px] text-slate-500 mt-1">Of {stats?.totalOpportunities || 0} total created</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Applicants</span>
                  <div className="w-8 h-8 rounded-xl bg-brand-blue-50 text-brand-blue-600 flex items-center justify-center">
                    <FiUsers className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{stats?.totalApplicants || 0}</p>
                <p className="text-[11px] text-slate-500 mt-1">Across all campaigns</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Pending Review</span>
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <FiClock className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-600">{stats?.pendingReviews || 0}</p>
                <p className="text-[11px] text-slate-500 mt-1">Needs review</p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Accepted</span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <FiCheckCircle className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">{stats?.acceptedVolunteers || 0}</p>
                <p className="text-[11px] text-emerald-700 mt-1 font-medium">Volunteers onboarded</p>
              </div>
            </div>

            {/* Middle Section: Chart & Opportunities list */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
              {/* Applicant Status Distribution Chart (Recharts) */}
              <div className="lg:col-span-5 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
                <h3 className="text-sm font-bold text-slate-900 mb-1">
                  Applicant Pipeline Status
                </h3>
                <p className="text-xs text-slate-500 mb-6">Distribution of candidate review outcomes</p>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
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
                      <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Published Opportunities Summary */}
              <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">Your Created Causes</h3>
                      <p className="text-xs text-slate-500">Current postings status and capacity</p>
                    </div>
                    <Link
                      to="/organizer/opportunities"
                      className="text-xs font-bold text-brand-green-700 hover:text-brand-green-800 flex items-center gap-1"
                    >
                      <span>Manage All</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="divide-y divide-slate-100">
                    {opportunities.slice(0, 4).map((opp) => (
                      <div key={opp.id} className="py-3 flex items-center justify-between gap-4">
                        <div className="truncate">
                          <Link to={`/opportunities/${opp.id}`} className="text-sm font-bold text-slate-800 hover:underline truncate block">
                            {opp.title}
                          </Link>
                          <span className="text-xs text-slate-500">
                            {opp.volunteersAcceptedCount || 0} / {opp.volunteersNeeded} filled • {opp.category?.name}
                          </span>
                        </div>
                        <span
                          className={`shrink-0 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            opp.status === 'PUBLISHED'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {opp.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <Link
                    to="/organizer/create-opportunity"
                    className="w-full py-2.5 rounded-xl border border-dashed border-slate-300 hover:border-brand-green-500 hover:bg-brand-green-50/50 text-xs font-bold text-slate-600 hover:text-brand-green-700 transition-all flex items-center justify-center gap-1.5"
                  >
                    <FiPlusCircle className="w-4 h-4" />
                    <span>Post Another Volunteering Cause</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Recent Applicants Section */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Recent Candidate Applications</h3>
                  <p className="text-xs text-slate-500">Review volunteer skill match percentages and decisions</p>
                </div>
                <Link
                  to="/organizer/applicants"
                  className="text-xs font-bold text-brand-green-700 hover:text-brand-green-800 flex items-center gap-1"
                >
                  <span>Review All Applicants</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {recentApplicants.length === 0 ? (
                <p className="text-xs text-slate-500 py-6 text-center">No applications received yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                      <tr>
                        <th className="px-4 py-3">Volunteer</th>
                        <th className="px-4 py-3">Cause Applied For</th>
                        <th className="px-4 py-3">Match Score</th>
                        <th className="px-4 py-3">Status</th>
                        <th className="px-4 py-3 text-right">Applied</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {recentApplicants.map((app) => (
                        <tr key={app.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-slate-900">{app.volunteerName}</p>
                            <p className="text-slate-500 text-[11px] truncate max-w-xs">{app.volunteerHeadline || app.volunteerEmail}</p>
                          </td>
                          <td className="px-4 py-3.5 font-medium text-slate-800 max-w-xs truncate">
                            {app.opportunityTitle}
                          </td>
                          <td className="px-4 py-3.5">
                            <MatchBadge score={app.matchScore} size="sm" />
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider ${
                                app.status === 'ACCEPTED'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : app.status === 'REJECTED'
                                  ? 'bg-rose-100 text-rose-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {app.status}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-right text-slate-500">
                            {new Date(app.appliedAt).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default OrganizerDashboard;
