import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import MatchBadge from '../components/MatchBadge';
import {
  FiZap,
  FiCheck,
  FiInfo,
  FiMapPin,
  FiGlobe,
  FiArrowRight,
  FiLayers,
  FiBookmark,
  FiStar,
} from 'react-icons/fi';

const VolunteerMatches = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setLoading(true);
        const res = await api.get('/volunteer/matches');
        setMatches(res.data);
      } catch (err) {
        console.error('Error fetching matches', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        {/* Title Header */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-green-50 text-brand-green-800 text-xs font-bold border border-brand-green-200 mb-2">
            <FiZap className="w-3.5 h-3.5 text-brand-green-600" />
            <span>Intelligent Matching Engine</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Personalized Skill Matches
          </h1>
          <p className="mt-1 text-sm text-slate-500 max-w-2xl">
            Opportunities ranked by compatibility with your registered skills, cause interests, geographical location, and schedule availability.
          </p>
        </div>

        {/* Algorithm Weighting Explanation Card */}
        <div className="mb-8 p-5 sm:p-6 rounded-3xl bg-white border border-slate-200 shadow-xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-1.5">
            <FiInfo className="w-4 h-4 text-brand-blue-600" />
            How Your Match Score Is Calculated
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-extrabold text-brand-green-700 text-base">55%</span>
              <p className="font-bold text-slate-800 mt-0.5">Skill Overlap</p>
              <p className="text-[11px] text-slate-500">Shared technical, healthcare, or event skills</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-extrabold text-brand-blue-700 text-base">20%</span>
              <p className="font-bold text-slate-800 mt-0.5">Cause Interest</p>
              <p className="text-[11px] text-slate-500">Alignment with your chosen mission categories</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-extrabold text-teal-700 text-base">15%</span>
              <p className="font-bold text-slate-800 mt-0.5">Location & Remote</p>
              <p className="text-[11px] text-slate-500">Proximity to event or remote flexibility</p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
              <span className="font-extrabold text-purple-700 text-base">10%</span>
              <p className="font-bold text-slate-800 mt-0.5">Schedule</p>
              <p className="text-[11px] text-slate-500">Weekday, weekend, or flexible match</p>
            </div>
          </div>
        </div>

        {/* Matches List */}
        {loading ? (
          <LoadingSpinner text="Computing smart matches..." />
        ) : matches.length === 0 ? (
          <EmptyState
            icon={FiZap}
            title="No matches found"
            description="Try updating your skills in your volunteer profile to discover matching causes."
            actionText="Update Profile Skills"
            actionLink="/volunteer/profile"
          />
        ) : (
          <div className="space-y-4">
            {matches.map((opp) => {
              const breakdown = opp.matchBreakdown;

              return (
                <div
                  key={opp.id}
                  className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs hover:border-brand-green-300 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-brand-blue-50 text-brand-blue-700 border border-brand-blue-100">
                        {opp.category?.name}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        by {opp.organizationName}
                      </span>
                    </div>

                    <Link
                      to={`/opportunities/${opp.id}`}
                      className="block text-lg font-bold text-slate-900 hover:text-brand-green-700 transition-colors"
                    >
                      {opp.title}
                    </Link>

                    <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                      {opp.description}
                    </p>

                    {/* Reasons breakdown */}
                    {breakdown?.reasons && breakdown.reasons.length > 0 && (
                      <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                        {breakdown.reasons.slice(0, 3).map((r, i) => (
                          <span key={i} className="flex items-center gap-1.5 font-medium">
                            <FiCheck className="w-3.5 h-3.5 text-brand-green-600" />
                            {r}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right Score & Action Column */}
                  <div className="shrink-0 flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-3 border-t md:border-t-0 md:border-l border-slate-100 pt-3 md:pt-0 md:pl-6">
                    <MatchBadge score={opp.matchScore} level={breakdown?.matchLevel} size="lg" />

                    <Link
                      to={`/opportunities/${opp.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-brand-green-600 hover:bg-brand-green-700 shadow-sm transition-all"
                    >
                      <span>View & Apply</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default VolunteerMatches;
