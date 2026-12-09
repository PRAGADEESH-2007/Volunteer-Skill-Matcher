import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import MatchBadge from '../components/MatchBadge';
import { useToast } from '../context/ToastContext';
import {
  FiUsers,
  FiCheckCircle,
  FiXCircle,
  FiMail,
  FiPhone,
  FiMapPin,
  FiClock,
  FiFilter,
  FiMessageSquare,
  FiX,
  FiSend,
} from 'react-icons/fi';

const OrganizerApplicants = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedOppFilter = searchParams.get('opportunityId') || '';

  const [applicants, setApplicants] = useState([]);
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [oppFilter, setOppFilter] = useState(selectedOppFilter);

  // Review modal state
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [targetApplicant, setTargetApplicant] = useState(null);
  const [reviewAction, setReviewAction] = useState('ACCEPTED'); // ACCEPTED or REJECTED
  const [reviewNotes, setReviewNotes] = useState('');
  const [reviewing, setReviewing] = useState(false);

  const { success, error } = useToast();

  const loadData = async () => {
    try {
      setLoading(true);
      const [appsRes, oppsRes] = await Promise.all([
        api.get('/organizer/applicants'),
        api.get('/organizer/opportunities'),
      ]);
      setApplicants(appsRes.data);
      setOpportunities(oppsRes.data);
    } catch (err) {
      console.error('Error loading applicants', err);
      error('Failed to load candidate applications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openReviewModal = (applicant, action) => {
    setTargetApplicant(applicant);
    setReviewAction(action);
    setReviewNotes(
      action === 'ACCEPTED'
        ? 'Congratulations! We are delighted to accept your application. We will reach out shortly with project onboarding details.'
        : 'Thank you for your interest. We reviewed your profile and have decided to proceed with other candidates at this time.'
    );
    setReviewModalOpen(true);
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!targetApplicant) return;

    try {
      setReviewing(true);
      await api.put(`/organizer/applications/${targetApplicant.id}/review`, {
        status: reviewAction,
        reviewNotes: reviewNotes.trim(),
      });

      success(
        reviewAction === 'ACCEPTED'
          ? `Accepted ${targetApplicant.volunteerName} for ${targetApplicant.opportunityTitle}`
          : `Rejected application for ${targetApplicant.volunteerName}`
      );

      setReviewModalOpen(false);
      loadData();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to update application review');
    } finally {
      setReviewing(false);
    }
  };

  const filteredApplicants = applicants.filter((app) => {
    if (statusFilter !== 'ALL' && app.status !== statusFilter) return false;
    if (oppFilter && String(app.opportunityId) !== String(oppFilter)) return false;
    return true;
  });

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Applicant Review Hub
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Evaluate volunteer capabilities, match compatibility scores, and make onboarding decisions.
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="mb-6 p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {/* Status pills */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
              {['ALL', 'PENDING', 'ACCEPTED', 'REJECTED'].map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    statusFilter === st
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st === 'ALL' ? 'All' : st.charAt(0) + st.slice(1).toLowerCase()}
                </button>
              ))}
            </div>

            {/* Opportunity Dropdown */}
            <select
              value={oppFilter}
              onChange={(e) => {
                setOppFilter(e.target.value);
                setSearchParams(e.target.value ? { opportunityId: e.target.value } : {});
              }}
              className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold bg-white text-slate-700"
            >
              <option value="">All Volunteering Causes</option>
              {opportunities.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.title}
                </option>
              ))}
            </select>
          </div>

          <p className="text-xs font-semibold text-slate-500">
            Showing <span className="font-bold text-slate-800">{filteredApplicants.length}</span> applicants
          </p>
        </div>

        {/* Applicants List */}
        {loading ? (
          <LoadingSpinner text="Loading applicants..." />
        ) : filteredApplicants.length === 0 ? (
          <EmptyState
            icon={FiUsers}
            title="No applicants found"
            description="There are currently no volunteer applications matching your filter criteria."
          />
        ) : (
          <div className="space-y-4">
            {filteredApplicants.map((app) => (
              <div
                key={app.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-brand-green-500 to-brand-blue-500 text-white font-bold text-base flex items-center justify-center shrink-0">
                      {app.volunteerName?.charAt(0) || 'V'}
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-slate-900">{app.volunteerName}</h3>
                      <p className="text-xs text-slate-500 max-w-md">{app.volunteerHeadline || 'Registered Volunteer'}</p>
                      <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500">
                        {app.volunteerEmail && (
                          <span className="flex items-center gap-1">
                            <FiMail className="w-3.5 h-3.5 text-slate-400" />
                            {app.volunteerEmail}
                          </span>
                        )}
                        {app.volunteerPhone && (
                          <span className="flex items-center gap-1">
                            <FiPhone className="w-3.5 h-3.5 text-slate-400" />
                            {app.volunteerPhone}
                          </span>
                        )}
                        {app.volunteerLocation && (
                          <span className="flex items-center gap-1">
                            <FiMapPin className="w-3.5 h-3.5 text-slate-400" />
                            {app.volunteerLocation}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <MatchBadge score={app.matchScore} size="md" />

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

                {/* Opportunity and Cover Letter */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">
                      Applied For:{' '}
                      <Link to={`/opportunities/${app.opportunityId}`} className="text-brand-green-700 hover:underline">
                        {app.opportunityTitle}
                      </Link>
                    </span>
                    <span className="text-slate-400">
                      Applied on {new Date(app.appliedAt).toLocaleDateString()}
                    </span>
                  </div>

                  {app.coverNote && (
                    <div className="pt-2 text-slate-600 leading-relaxed italic border-t border-slate-200/60">
                      "{app.coverNote}"
                    </div>
                  )}

                  {app.availabilityNote && (
                    <p className="text-slate-500 font-medium">
                      Availability: <span className="text-slate-700">{app.availabilityNote}</span>
                    </p>
                  )}
                </div>

                {/* Volunteer Skills */}
                {app.volunteerSkills && app.volunteerSkills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <span className="text-xs font-bold text-slate-500 mr-1">Skills:</span>
                    {app.volunteerSkills.map((sk) => (
                      <span key={sk.id} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium">
                        {sk.name}
                      </span>
                    ))}
                  </div>
                )}

                {/* Decision Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs text-slate-400">
                    {app.reviewedAt ? `Reviewed ${new Date(app.reviewedAt).toLocaleDateString()}` : 'Awaiting your review'}
                  </span>

                  <div className="flex items-center gap-2">
                    {app.status === 'PENDING' ? (
                      <>
                        <button
                          onClick={() => openReviewModal(app, 'REJECTED')}
                          className="px-3.5 py-1.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-xs font-bold text-rose-600 transition-colors flex items-center gap-1"
                        >
                          <FiXCircle className="w-3.5 h-3.5" />
                          <span>Reject</span>
                        </button>
                        <button
                          onClick={() => openReviewModal(app, 'ACCEPTED')}
                          className="px-4 py-1.5 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white text-xs font-bold shadow-sm transition-all flex items-center gap-1"
                        >
                          <FiCheckCircle className="w-3.5 h-3.5" />
                          <span>Accept Volunteer</span>
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => openReviewModal(app, app.status === 'ACCEPTED' ? 'REJECTED' : 'ACCEPTED')}
                        className="text-xs font-bold text-slate-500 hover:text-slate-800 hover:underline"
                      >
                        Change Decision
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Review & Notes Modal */}
        {reviewModalOpen && targetApplicant && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-start justify-between pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {reviewAction === 'ACCEPTED' ? 'Accept Volunteer' : 'Reject Application'}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {targetApplicant.volunteerName} for {targetApplicant.opportunityTitle}
                  </p>
                </div>
                <button
                  onClick={() => setReviewModalOpen(false)}
                  className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
                >
                  <FiX className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleReviewSubmit} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Feedback & Onboarding Message to Volunteer *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={reviewNotes}
                    onChange={(e) => setReviewNotes(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 leading-relaxed"
                  ></textarea>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setReviewModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 border border-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={reviewing}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm transition-all ${
                      reviewAction === 'ACCEPTED'
                        ? 'bg-brand-green-600 hover:bg-brand-green-700'
                        : 'bg-rose-600 hover:bg-rose-700'
                    }`}
                  >
                    <FiSend className="w-3.5 h-3.5" />
                    <span>{reviewing ? 'Saving...' : `Confirm ${reviewAction}`}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default OrganizerApplicants;
