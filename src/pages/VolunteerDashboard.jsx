import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import OpportunityCard from '../components/OpportunityCard';
import LoadingSpinner from '../components/LoadingSpinner';
import MatchBadge from '../components/MatchBadge';
import {
  FiFileText,
  FiCheckCircle,
  FiClock,
  FiBookmark,
  FiAward,
  FiZap,
  FiArrowRight,
  FiUsers,
  FiHeart,
} from 'react-icons/fi';

const VolunteerDashboard = () => {
  const { user, profile } = useAuth();
  const [stats, setStats] = useState(null);
  const [matches, setMatches] = useState([]);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        const [statsRes, matchesRes, appsRes] = await Promise.all([
          api.get('/volunteer/stats'),
          api.get('/volunteer/matches'),
          api.get('/volunteer/applications'),
        ]);
        setStats(statsRes.data);
        setMatches(matchesRes.data.slice(0, 3));
        setApplications(appsRes.data.slice(0, 4));
      } catch (err) {
        console.error('Error fetching volunteer dashboard data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        {/* Welcome Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-brand-green-700 via-brand-green-800 to-brand-blue-800 text-white shadow-lg shadow-brand-green-900/10 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-200 bg-brand-green-900/60 px-3 py-1 rounded-full border border-brand-green-500/30">
              Volunteer Impact Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
              Welcome back, {user?.fullName}!
            </h1>
            <p className="mt-1 text-xs sm:text-sm text-brand-green-100 max-w-xl">
              {profile?.volunteerProfile?.headline || 'Passionate volunteer dedicated to creating real community change.'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/volunteer/matches"
              className="px-4 py-2.5 rounded-xl bg-white text-brand-green-900 font-bold text-xs sm:text-sm shadow-md hover:bg-brand-green-50 transition-all flex items-center gap-1.5"
            >
              <FiZap className="w-4 h-4 text-brand-green-600" />
              <span>Explore Top Matches</span>
            </Link>
          </div>
        </div>

        {/* Metric Cards Grid */}
        {loading ? (
          <LoadingSpinner text="Loading dashboard metrics..." />
        ) : (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-10">
              {/* Stat 1: Applications */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Applications</span>
                  <div className="w-8 h-8 rounded-xl bg-brand-blue-50 text-brand-blue-600 flex items-center justify-center">
                    <FiFileText className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{stats?.totalApplications || 0}</p>
                <p className="text-[11px] text-slate-500 mt-1">Total submitted</p>
              </div>

              {/* Stat 2: Accepted */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Accepted</span>
                  <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <FiCheckCircle className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-emerald-600">{stats?.acceptedApplications || 0}</p>
                <p className="text-[11px] text-emerald-700 mt-1 font-medium">Ready to serve</p>
              </div>

              {/* Stat 3: In Review */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">In Review</span>
                  <div className="w-8 h-8 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
                    <FiClock className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-amber-600">{stats?.pendingApplications || 0}</p>
                <p className="text-[11px] text-slate-500 mt-1">Pending review</p>
              </div>

              {/* Stat 4: Impact Hours */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Impact Hours</span>
                  <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                    <FiAward className="w-4 h-4" />
                  </div>
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-slate-900">{stats?.hoursContributed || 0}</p>
                <p className="text-[11px] text-purple-700 mt-1 font-medium">Community service</p>
              </div>
            </div>

            {/* Smart Matches Section */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <FiZap className="w-5 h-5 text-brand-green-600" />
                    Top Personalized Skill Matches
                  </h2>
                  <p className="text-xs text-slate-500">
                    Highest scoring causes based on your active skills and availability.
                  </p>
                </div>
                <Link
                  to="/volunteer/matches"
                  className="text-xs font-bold text-brand-green-700 hover:text-brand-green-800 flex items-center gap-1"
                >
                  <span>View All Matches</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {matches.map((opp) => (
                  <OpportunityCard key={opp.id} opportunity={opp} />
                ))}
              </div>
            </div>

            {/* Recent Applications Table */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FiFileText className="w-5 h-5 text-brand-blue-600" />
                  Recent Applications
                </h2>
                <Link
                  to="/volunteer/applications"
                  className="text-xs font-bold text-brand-blue-700 hover:text-brand-blue-800 flex items-center gap-1"
                >
                  <span>Manage Applications</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                {applications.length === 0 ? (
                  <div className="p-8 text-center text-xs text-slate-500">
                    You have not submitted any applications yet.{' '}
                    <Link to="/opportunities" className="text-brand-green-600 font-bold hover:underline">
                      Find a cause to apply to!
                    </Link>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-slate-50/70 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                        <tr>
                          <th className="px-5 py-3">Cause Title</th>
                          <th className="px-5 py-3">Organization</th>
                          <th className="px-5 py-3">Match Score</th>
                          <th className="px-5 py-3">Status</th>
                          <th className="px-5 py-3 text-right">Applied Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {applications.map((app) => (
                          <tr key={app.id} className="hover:bg-slate-50/80 transition-colors">
                            <td className="px-5 py-3.5 font-bold text-slate-900">
                              <Link to={`/opportunities/${app.opportunityId}`} className="hover:underline">
                                {app.opportunityTitle}
                              </Link>
                            </td>
                            <td className="px-5 py-3.5 text-slate-600">{app.organizationName}</td>
                            <td className="px-5 py-3.5">
                              <MatchBadge score={app.matchScore} size="sm" />
                            </td>
                            <td className="px-5 py-3.5">
                              <span
                                className={`inline-block px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider ${
                                  app.status === 'ACCEPTED'
                                    ? 'bg-emerald-100 text-emerald-800'
                                    : app.status === 'REJECTED'
                                    ? 'bg-rose-100 text-rose-800'
                                    : app.status === 'WITHDRAWN'
                                    ? 'bg-slate-100 text-slate-600'
                                    : 'bg-amber-100 text-amber-800'
                                }`}
                              >
                                {app.status}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-right text-slate-500">
                              {new Date(app.appliedAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default VolunteerDashboard;
