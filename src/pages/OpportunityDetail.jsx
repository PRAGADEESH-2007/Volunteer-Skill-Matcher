import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../api/client';
import MatchBadge from '../components/MatchBadge';
import ApplyModal from '../components/ApplyModal';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiCheckCircle,
  FiGlobe,
  FiBriefcase,
  FiClock,
  FiMail,
  FiPhone,
  FiBookmark,
  FiZap,
  FiArrowLeft,
  FiExternalLink,
  FiCheck,
  FiX,
  FiAlertCircle,
} from 'react-icons/fi';

const OpportunityDetail = () => {
  const { id } = useParams();
  const { user, isVolunteer } = useAuth();
  const { success, error } = useToast();
  const navigate = useNavigate();

  const [opportunity, setOpportunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [savingBookmark, setSavingBookmark] = useState(false);

  useEffect(() => {
    const fetchOpportunity = async () => {
      try {
        setLoading(true);
        const res = await api.get(`/opportunities/public/${id}`);
        setOpportunity(res.data);
        setIsSaved(res.data.saved || false);
      } catch (err) {
        console.error('Error fetching opportunity detail', err);
        error('Could not load opportunity details');
      } finally {
        setLoading(false);
      }
    };
    fetchOpportunity();
  }, [id]);

  const handleBookmark = async () => {
    if (!user) {
      error('Please sign in as a volunteer to bookmark');
      return;
    }
    if (!isVolunteer) {
      error('Only volunteers can bookmark opportunities');
      return;
    }
    try {
      setSavingBookmark(true);
      const res = await api.post(`/volunteer/saved/${opportunity.id}`);
      setIsSaved(res.data.saved);
      success(res.data.message);
    } catch (err) {
      error('Failed to update bookmark');
    } finally {
      setSavingBookmark(false);
    }
  };

  const handleApplySuccess = (applicationData) => {
    setOpportunity((prev) => ({
      ...prev,
      hasApplied: true,
      applicationStatus: 'PENDING',
    }));
  };

  if (loading) {
    return <LoadingSpinner text="Loading opportunity details..." />;
  }

  if (!opportunity) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-slate-800">Opportunity not found</h2>
        <Link to="/opportunities" className="mt-4 inline-block text-brand-green-600 font-bold hover:underline">
          Return to All Causes
        </Link>
      </div>
    );
  }

  const percentFilled = Math.min(
    100,
    Math.round(((opportunity.volunteersAcceptedCount || 0) / (opportunity.volunteersNeeded || 1)) * 100)
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full min-h-[calc(100vh-10rem)]">
      {/* Back button */}
      <Link
        to="/opportunities"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition-colors"
      >
        <FiArrowLeft className="w-4 h-4" />
        <span>Back to All Causes</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Main Opportunity Content */}
        <div className="lg:col-span-8 space-y-6">
          {/* Header Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-brand-blue-50 text-brand-blue-700 border border-brand-blue-200">
                {opportunity.category?.name}
              </span>

              <div className="flex items-center gap-2">
                <span
                  className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                    opportunity.urgency === 'URGENT'
                      ? 'bg-rose-100 text-rose-700'
                      : opportunity.urgency === 'HIGH'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {opportunity.urgency} Urgency
                </span>

                {isVolunteer && opportunity.matchScore !== null && (
                  <MatchBadge score={opportunity.matchScore} level={opportunity.matchBreakdown?.matchLevel} size="md" />
                )}
              </div>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
              {opportunity.title}
            </h1>

            {/* Location & Remote badges */}
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium text-slate-600">
              <div className="flex items-center gap-1.5">
                {opportunity.remote ? (
                  <>
                    <FiGlobe className="w-4 h-4 text-brand-blue-600" />
                    <span className="text-brand-blue-700 font-bold">Virtual / Remote Opportunity</span>
                  </>
                ) : (
                  <>
                    <FiMapPin className="w-4 h-4 text-slate-400" />
                    <span>{opportunity.location || `${opportunity.city}, ${opportunity.state}`}</span>
                  </>
                )}
              </div>

              {opportunity.startDate && (
                <div className="flex items-center gap-1.5">
                  <FiCalendar className="w-4 h-4 text-slate-400" />
                  <span>
                    Starts {new Date(opportunity.startDate).toLocaleDateString()}
                    {opportunity.endDate && ` — Ends ${new Date(opportunity.endDate).toLocaleDateString()}`}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Smart Match Breakdown (If Volunteer) */}
          {isVolunteer && opportunity.matchBreakdown && (
            <div className="bg-gradient-to-br from-emerald-50/70 via-white to-sky-50/70 p-6 sm:p-7 rounded-3xl border border-emerald-100 shadow-xs">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-brand-green-100 text-brand-green-700 flex items-center justify-center">
                    <FiZap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Personalized Match Breakdown</h3>
                    <p className="text-xs text-slate-500">Calculated specifically for your profile</p>
                  </div>
                </div>
                <MatchBadge score={opportunity.matchScore} level={opportunity.matchBreakdown?.matchLevel} size="md" />
              </div>

              <div className="space-y-2 mt-4 text-xs">
                {opportunity.matchBreakdown.reasons?.map((reason, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-slate-700 font-medium">
                    <FiCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Detailed Description */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-lg font-bold text-slate-900">About the Opportunity</h3>
            <div className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {opportunity.description}
            </div>

            {/* Required Skills & Compatibility */}
            <div className="pt-6 border-t border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 mb-3">Required & Desired Skills</h4>
              <div className="flex flex-wrap gap-2">
                {opportunity.requiredSkills?.map((skill) => {
                  const skillName = typeof skill === 'string' ? skill : skill.name;
                  const isMatched = opportunity.matchBreakdown?.matchingSkills?.includes(skillName);

                  return (
                    <span
                      key={typeof skill === 'object' ? skill.id : skillName}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold ${
                        isMatched
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {isMatched && <FiCheck className="w-3.5 h-3.5 text-emerald-600" />}
                      <span>{skillName}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Organization Card & Action Box */}
        <div className="lg:col-span-4 space-y-6">
          {/* Action / Apply Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
            <h3 className="text-base font-bold text-slate-900 mb-4">Volunteer Capacity</h3>

            <div className="mb-4">
              <div className="flex justify-between text-xs text-slate-600 font-medium mb-1.5">
                <span>Accepted Volunteers</span>
                <span className="font-bold text-slate-800">
                  {opportunity.volunteersAcceptedCount || 0} / {opportunity.volunteersNeeded}
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    percentFilled >= 100 ? 'bg-amber-500' : 'bg-brand-green-500'
                  }`}
                  style={{ width: `${percentFilled}%` }}
                ></div>
              </div>
            </div>

            {/* Apply & Bookmark Buttons */}
            {opportunity.hasApplied ? (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-center">
                <FiCheckCircle className="w-6 h-6 text-emerald-600 mx-auto mb-1.5" />
                <p className="text-xs font-bold text-emerald-900">Application Submitted</p>
                <p className="text-[11px] text-emerald-700 capitalize mt-0.5">
                  Status: {opportunity.applicationStatus?.toLowerCase()}
                </p>
                <Link
                  to="/volunteer/applications"
                  className="mt-3 inline-block text-xs font-bold text-emerald-800 underline"
                >
                  View My Applications
                </Link>
              </div>
            ) : isVolunteer ? (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setApplyModalOpen(true)}
                  className="w-full py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-sm shadow-md shadow-brand-green-500/20 transition-all"
                >
                  Apply For This Cause
                </button>

                <button
                  type="button"
                  onClick={handleBookmark}
                  disabled={savingBookmark}
                  className={`w-full py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                    isSaved
                      ? 'bg-amber-50 border-amber-200 text-amber-700'
                      : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <FiBookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? 'Bookmarked' : 'Save To Bookmarks'}</span>
                </button>
              </div>
            ) : user ? (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 text-center">
                You are currently signed in as an Organizer or Admin. Only volunteer accounts can apply to causes.
              </div>
            ) : (
              <div className="space-y-3">
                <Link
                  to="/login"
                  state={{ from: { pathname: `/opportunities/${opportunity.id}` } }}
                  className="w-full block text-center py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white font-bold text-sm shadow-md shadow-brand-green-500/20 transition-all"
                >
                  Sign In to Apply
                </Link>
                <Link
                  to="/register"
                  className="w-full block text-center py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                >
                  Register as Volunteer
                </Link>
              </div>
            )}
          </div>

          {/* Organization Profile Card */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">Hosted by</h3>

            <div className="flex items-center gap-3">
              {opportunity.organizationLogoUrl ? (
                <img
                  src={opportunity.organizationLogoUrl}
                  alt={opportunity.organizationName}
                  className="w-12 h-12 rounded-2xl object-cover border border-slate-100"
                />
              ) : (
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-green-600 to-brand-blue-500 text-white flex items-center justify-center text-lg font-bold">
                  {opportunity.organizationName?.charAt(0) || 'O'}
                </div>
              )}
              <div>
                <h4 className="text-sm font-bold text-slate-900">{opportunity.organizationName}</h4>
                {opportunity.organizationVerified && (
                  <span className="text-[11px] font-semibold text-brand-green-700 flex items-center gap-1">
                    <FiCheckCircle className="w-3.5 h-3.5" />
                    Verified Organization
                  </span>
                )}
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <FiMapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{opportunity.organizationCity || 'United States'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      <ApplyModal
        isOpen={applyModalOpen}
        onClose={() => setApplyModalOpen(false)}
        opportunity={opportunity}
        onApplicationSuccess={handleApplySuccess}
      />
    </div>
  );
};

export default OpportunityDetail;
