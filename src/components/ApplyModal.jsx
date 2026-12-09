import React, { useState } from 'react';
import { FiX, FiSend, FiZap, FiCheck, FiHeart } from 'react-icons/fi';
import api from '../api/client';
import { useToast } from '../context/ToastContext';
import MatchBadge from './MatchBadge';

const ApplyModal = ({ isOpen, onClose, opportunity, onApplicationSuccess }) => {
  const [coverNote, setCoverNote] = useState('');
  const [availabilityNote, setAvailabilityNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { success, error } = useToast();

  if (!isOpen || !opportunity) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!coverNote.trim()) {
      error('Please write a brief note explaining your interest');
      return;
    }

    try {
      setSubmitting(true);
      const res = await api.post('/volunteer/applications', {
        opportunityId: opportunity.id,
        coverNote: coverNote.trim(),
        availabilityNote: availabilityNote.trim(),
      });
      success('Application submitted successfully! The organizer will review your profile.');
      onClose();
      if (onApplicationSuccess) {
        onApplicationSuccess(res.data);
      }
    } catch (err) {
      error(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-100 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-brand-green-700 bg-brand-green-50 px-2.5 py-0.5 rounded-full">
              Volunteer Application
            </span>
            <h3 className="mt-1 text-xl font-bold text-slate-900 leading-snug">
              {opportunity.title}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{opportunity.organizationName}</p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-lg transition-colors"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Smart Match summary banner */}
        {opportunity.matchScore !== null && opportunity.matchScore !== undefined && (
          <div className="mt-5 p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-sky-50 border border-emerald-100/80 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-emerald-900 flex items-center gap-1.5">
                <FiZap className="w-4 h-4 text-emerald-600" />
                Algorithm Match Compatibility
              </p>
              <p className="text-[11px] text-slate-600 mt-0.5">
                Calculated from your skills, interests, and schedule preferences.
              </p>
            </div>
            <MatchBadge score={opportunity.matchScore} level={opportunity.matchBreakdown?.matchLevel} size="md" />
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Why are you interested in this cause? *
            </label>
            <textarea
              required
              rows={4}
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
              placeholder="Share what excites you about this organization, relevant skills, and past community contributions..."
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 focus:border-transparent transition-all placeholder:text-slate-400"
            ></textarea>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
              Availability & Scheduling Confirmation
            </label>
            <input
              type="text"
              value={availabilityNote}
              onChange={(e) => setAvailabilityNote(e.target.value)}
              placeholder="e.g. Saturdays 10am-2pm, or flexible on remote tasks"
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 focus:border-transparent transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:bg-slate-100 border border-slate-200 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-brand-green-600 hover:bg-brand-green-700 shadow-md shadow-brand-green-500/20 transition-all disabled:opacity-50"
            >
              <FiSend className="w-4 h-4" />
              <span>{submitting ? 'Submitting...' : 'Send Application'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplyModal;
