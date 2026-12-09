import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmModal from '../components/ConfirmModal';
import MatchBadge from '../components/MatchBadge';
import { useToast } from '../context/ToastContext';
import {
  FiFileText,
  FiClock,
  FiCheckCircle,
  FiXCircle,
  FiCornerDownLeft,
  FiMessageSquare,
  FiArrowRight,
} from 'react-icons/fi';

const VolunteerApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('ALL');
  const [withdrawModalOpen, setWithdrawModalOpen] = useState(false);
  const [selectedAppId, setSelectedAppId] = useState(null);
  const { success, error } = useToast();

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await api.get('/volunteer/applications');
      setApplications(res.data);
    } catch (err) {
      console.error('Error fetching applications', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleWithdrawClick = (appId) => {
    setSelectedAppId(appId);
    setWithdrawModalOpen(true);
  };

  const confirmWithdraw = async () => {
    if (!selectedAppId) return;
    try {
      await api.put(`/volunteer/applications/${selectedAppId}/withdraw`);
      success('Application successfully withdrawn');
      setWithdrawModalOpen(false);
      fetchApplications();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to withdraw application');
    }
  };

  const filteredApps = applications.filter((app) => {
    if (activeTab === 'ALL') return true;
    return app.status === activeTab;
  });

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            My Applications
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track your submissions, organizer review decisions, and active volunteering status.
          </p>
        </div>

        {/* Status Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 border-b border-slate-200 pb-3">
          {['ALL', 'PENDING', 'ACCEPTED', 'REJECTED', 'WITHDRAWN'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab
                  ? 'bg-brand-green-600 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab === 'ALL' ? 'All Applications' : tab.charAt(0) + tab.slice(1).toLowerCase()}
              <span className="ml-1.5 opacity-80">
                ({tab === 'ALL' ? applications.length : applications.filter((a) => a.status === tab).length})
              </span>
            </button>
          ))}
        </div>

        {loading ? (
          <LoadingSpinner text="Loading applications..." />
        ) : filteredApps.length === 0 ? (
          <EmptyState
            icon={FiFileText}
            title="No applications in this category"
            description="Explore our active causes to apply for opportunities that fit your skills."
            actionText="Find Opportunities"
            actionLink="/opportunities"
          />
        ) : (
          <div className="space-y-4">
            {filteredApps.map((app) => (
              <div
                key={app.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-semibold text-slate-500">
                      Organized by {app.organizationName}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">
                      <Link to={`/opportunities/${app.opportunityId}`} className="hover:underline">
                        {app.opportunityTitle}
                      </Link>
                    </h3>
                  </div>

                  <div className="flex items-center gap-3">
                    <MatchBadge score={app.matchScore} size="sm" />

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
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
                  </div>
                </div>

                {/* Cover Note Snippet */}
                {app.coverNote && (
                  <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600">
                    <span className="font-bold text-slate-700 block mb-1">Your Submitted Note:</span>
                    <p className="italic leading-relaxed">"{app.coverNote}"</p>
                  </div>
                )}

                {/* Organizer Review Notes if accepted / rejected */}
                {app.reviewNotes && (
                  <div
                    className={`p-3.5 rounded-2xl border text-xs ${
                      app.status === 'ACCEPTED'
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    <span className="font-bold flex items-center gap-1.5 mb-1">
                      <FiMessageSquare className="w-3.5 h-3.5" />
                      Feedback from Organizer:
                    </span>
                    <p className="leading-relaxed">{app.reviewNotes}</p>
                  </div>
                )}

                {/* Footer metadata & Withdraw button */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Applied on {new Date(app.appliedAt).toLocaleDateString()}</span>

                  <div className="flex items-center gap-3">
                    {app.status === 'PENDING' && (
                      <button
                        type="button"
                        onClick={() => handleWithdrawClick(app.id)}
                        className="text-xs font-semibold text-rose-600 hover:text-rose-700 hover:underline flex items-center gap-1"
                      >
                        <FiCornerDownLeft className="w-3.5 h-3.5" />
                        <span>Withdraw Application</span>
                      </button>
                    )}

                    <Link
                      to={`/opportunities/${app.opportunityId}`}
                      className="text-xs font-bold text-brand-green-700 hover:text-brand-green-800 flex items-center gap-1"
                    >
                      <span>View Cause</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Withdraw Confirmation Modal */}
        <ConfirmModal
          isOpen={withdrawModalOpen}
          title="Withdraw Application?"
          message="Are you sure you want to withdraw this application? The organizer will be notified and your spot request will be canceled."
          confirmText="Yes, Withdraw"
          isDanger={true}
          onConfirm={confirmWithdraw}
          onCancel={() => setWithdrawModalOpen(false)}
        />
      </main>
    </div>
  );
};

export default VolunteerApplications;
