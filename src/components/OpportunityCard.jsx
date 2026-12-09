import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../api/client';
import MatchBadge from './MatchBadge';
import {
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiBookmark,
  FiArrowRight,
  FiCheckCircle,
  FiClock,
  FiGlobe,
} from 'react-icons/fi';

const OpportunityCard = ({ opportunity, onBookmarkToggle }) => {
  const { user, isVolunteer } = useAuth();
  const { success, error } = useToast();
  const [isSaved, setIsSaved] = useState(opportunity.saved || false);
  const [saving, setSaving] = useState(false);

  const handleBookmark = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) {
      error('Please sign in as a volunteer to bookmark opportunities');
      return;
    }
    if (!isVolunteer) {
      error('Only volunteer accounts can bookmark opportunities');
      return;
    }

    try {
      setSaving(true);
      const res = await api.post(`/volunteer/saved/${opportunity.id}`);
      setIsSaved(res.data.saved);
      success(res.data.message);
      if (onBookmarkToggle) onBookmarkToggle(opportunity.id, res.data.saved);
    } catch (err) {
      error(err.response?.data?.message || 'Failed to update bookmark');
    } finally {
      setSaving(false);
    }
  };

  const percentFilled = Math.min(
    100,
    Math.round(((opportunity.volunteersAcceptedCount || 0) / (opportunity.volunteersNeeded || 1)) * 100)
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md hover:border-brand-green-300 transition-all duration-300 flex flex-col justify-between overflow-hidden group">
      {/* Top Banner / Match & Urgency Header */}
      <div className="p-5 pb-3">
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-brand-blue-50 text-brand-blue-700 border border-brand-blue-100">
            {opportunity.category?.name || 'Community Cause'}
          </span>

          <div className="flex items-center gap-1.5">
            {isVolunteer && opportunity.matchScore !== null && opportunity.matchScore !== undefined && (
              <MatchBadge score={opportunity.matchScore} level={opportunity.matchBreakdown?.matchLevel} size="sm" />
            )}

            {isVolunteer && (
              <button
                onClick={handleBookmark}
                disabled={saving}
                className={`p-2 rounded-xl border transition-colors ${
                  isSaved
                    ? 'bg-amber-50 text-amber-600 border-amber-200'
                    : 'bg-slate-50 text-slate-400 hover:text-slate-600 border-slate-200'
                }`}
                title={isSaved ? 'Remove bookmark' : 'Save opportunity'}
              >
                <FiBookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>
        </div>

        {/* Title */}
        <Link to={`/opportunities/${opportunity.id}`} className="block group-hover:text-brand-green-700 transition-colors">
          <h3 className="text-base font-bold text-slate-900 leading-snug line-clamp-2">
            {opportunity.title}
          </h3>
        </Link>

        {/* Organization Information */}
        <div className="mt-2.5 flex items-center gap-2">
          {opportunity.organizationLogoUrl ? (
            <img
              src={opportunity.organizationLogoUrl}
              alt={opportunity.organizationName}
              className="w-5 h-5 rounded-full object-cover border border-slate-100"
            />
          ) : (
            <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-600">
              {opportunity.organizationName?.charAt(0) || 'O'}
            </div>
          )}
          <span className="text-xs font-medium text-slate-600 truncate">{opportunity.organizationName}</span>
          {opportunity.organizationVerified && (
            <span className="text-[10px] text-brand-green-600 font-semibold" title="Verified Non-Profit">✓</span>
          )}
        </div>

        {/* Description snippet */}
        <p className="mt-3 text-xs text-slate-500 line-clamp-2 leading-relaxed">
          {opportunity.description}
        </p>

        {/* Location & Schedule metadata */}
        <div className="mt-4 flex flex-wrap gap-y-1.5 gap-x-4 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            {opportunity.remote ? (
              <>
                <FiGlobe className="w-3.5 h-3.5 text-brand-blue-500" />
                <span className="text-brand-blue-700 font-medium">Remote / Virtual</span>
              </>
            ) : (
              <>
                <FiMapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{opportunity.city || opportunity.location || 'On-site'}</span>
              </>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <FiUsers className="w-3.5 h-3.5 text-slate-400" />
            <span>{opportunity.volunteersAcceptedCount || 0} / {opportunity.volunteersNeeded} spots</span>
          </div>
        </div>

        {/* Required Skills tags */}
        <div className="mt-4 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap gap-1.5">
            {opportunity.requiredSkills && opportunity.requiredSkills.slice(0, 3).map((skill) => {
              const skillName = typeof skill === 'string' ? skill : skill.name;
              return (
                <span
                  key={typeof skill === 'object' ? skill.id : skillName}
                  className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-700"
                >
                  {skillName}
                </span>
              );
            })}
            {opportunity.requiredSkills && opportunity.requiredSkills.length > 3 && (
              <span className="text-[11px] font-medium px-1.5 py-0.5 rounded-md bg-slate-100 text-slate-500">
                +{opportunity.requiredSkills.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Card Footer with Capacity Bar & Action */}
      <div className="bg-slate-50/70 p-4 border-t border-slate-100 flex items-center justify-between gap-3">
        {opportunity.hasApplied ? (
          <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-100/70 px-3 py-1 rounded-full">
            <FiCheckCircle className="w-3.5 h-3.5" />
            <span>Applied ({opportunity.applicationStatus})</span>
          </div>
        ) : (
          <div className="w-28">
            <div className="flex justify-between text-[10px] text-slate-500 font-medium mb-1">
              <span>Capacity</span>
              <span>{percentFilled}%</span>
            </div>
            <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  percentFilled >= 100 ? 'bg-amber-500' : 'bg-brand-green-500'
                }`}
                style={{ width: `${percentFilled}%` }}
              ></div>
            </div>
          </div>
        )}

        <Link
          to={`/opportunities/${opportunity.id}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-green-700 hover:text-brand-green-800 bg-white hover:bg-brand-green-50 px-3.5 py-1.5 rounded-xl border border-slate-200 transition-colors shadow-2xs"
        >
          <span>Details</span>
          <FiArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};

export default OpportunityCard;
