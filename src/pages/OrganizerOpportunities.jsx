import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../context/ToastContext';
import {
  FiLayers,
  FiPlusCircle,
  FiUsers,
  FiEdit,
  FiTrash2,
  FiCheckCircle,
  FiPauseCircle,
  FiGlobe,
  FiMapPin,
} from 'react-icons/fi';

const OrganizerOpportunities = () => {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedOppId, setSelectedOppId] = useState(null);
  const { success, error } = useToast();

  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      const res = await api.get('/organizer/opportunities');
      setOpportunities(res.data);
    } catch (err) {
      console.error('Error fetching opportunities', err);
      error('Failed to load opportunities');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOpportunities();
  }, []);

  const handleToggleStatus = async (opp) => {
    const nextStatus = opp.status === 'PUBLISHED' ? 'CLOSED' : 'PUBLISHED';
    try {
      await api.patch(`/organizer/opportunities/${opp.id}/status?status=${nextStatus}`);
      success(`Opportunity status updated to ${nextStatus}`);
      fetchOpportunities();
    } catch (err) {
      error('Failed to change status');
    }
  };

  const handleDeleteClick = (id) => {
    setSelectedOppId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedOppId) return;
    try {
      await api.delete(`/organizer/opportunities/${selectedOppId}`);
      success('Opportunity deleted successfully');
      setDeleteModalOpen(false);
      fetchOpportunities();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to delete opportunity');
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Manage Volunteering Causes
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Publish, update, and monitor participation for your organization's community initiatives.
            </p>
          </div>

          <Link
            to="/organizer/create-opportunity"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-brand-green-600 hover:bg-brand-green-700 shadow-md shadow-brand-green-500/20 transition-all shrink-0"
          >
            <FiPlusCircle className="w-4 h-4" />
            <span>Create New Cause</span>
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading your causes..." />
        ) : opportunities.length === 0 ? (
          <EmptyState
            icon={FiLayers}
            title="You haven't posted any causes yet"
            description="Create your first volunteer opportunity to start matching with passionate candidates."
            actionText="Post First Cause"
            actionLink="/organizer/create-opportunity"
          />
        ) : (
          <div className="space-y-4">
            {opportunities.map((opp) => (
              <div
                key={opp.id}
                className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs hover:border-slate-300 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
              >
                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                        opp.status === 'PUBLISHED'
                          ? 'bg-emerald-100 text-emerald-800'
                          : opp.status === 'CLOSED'
                          ? 'bg-slate-100 text-slate-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {opp.status}
                    </span>
                    <span className="text-[11px] font-bold text-brand-blue-700 bg-brand-blue-50 px-2.5 py-0.5 rounded-full">
                      {opp.category?.name}
                    </span>
                    <span className="text-xs text-slate-500">
                      Created {new Date(opp.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    <Link to={`/opportunities/${opp.id}`} className="hover:underline">
                      {opp.title}
                    </Link>
                  </h3>

                  <div className="flex flex-wrap gap-4 text-xs text-slate-600">
                    <div className="flex items-center gap-1.5">
                      {opp.remote ? (
                        <>
                          <FiGlobe className="w-3.5 h-3.5 text-brand-blue-500" />
                          <span className="text-brand-blue-700 font-medium">Remote</span>
                        </>
                      ) : (
                        <>
                          <FiMapPin className="w-3.5 h-3.5 text-slate-400" />
                          <span>{opp.city || opp.location}</span>
                        </>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 font-bold text-slate-700">
                      <FiUsers className="w-3.5 h-3.5 text-slate-400" />
                      <span>{opp.volunteersAcceptedCount || 0} / {opp.volunteersNeeded} Volunteers Accepted</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2 shrink-0 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100">
                  <Link
                    to={`/organizer/applicants?opportunityId=${opp.id}`}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 hover:text-brand-green-700 bg-slate-50 hover:bg-brand-green-50/60 border border-slate-200 transition-colors flex items-center gap-1.5"
                  >
                    <FiUsers className="w-3.5 h-3.5" />
                    <span>Applicants</span>
                  </Link>

                  <Link
                    to={`/organizer/edit-opportunity/${opp.id}`}
                    className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors"
                    title="Edit Cause"
                  >
                    <FiEdit className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => handleToggleStatus(opp)}
                    className="px-3 py-2 rounded-xl text-xs font-semibold border border-slate-200 hover:bg-slate-50 text-slate-700 transition-colors"
                    title={opp.status === 'PUBLISHED' ? 'Close Opportunity' : 'Publish Opportunity'}
                  >
                    {opp.status === 'PUBLISHED' ? 'Close' : 'Publish'}
                  </button>

                  <button
                    onClick={() => handleDeleteClick(opp.id)}
                    className="p-2 rounded-xl text-rose-600 hover:bg-rose-50 border border-rose-200 transition-colors"
                    title="Delete Opportunity"
                  >
                    <FiTrash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          isOpen={deleteModalOpen}
          title="Delete Volunteering Cause?"
          message="Are you sure you want to delete this cause? All associated candidate applications will also be removed."
          confirmText="Yes, Delete"
          isDanger={true}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteModalOpen(false)}
        />
      </main>
    </div>
  );
};

export default OrganizerOpportunities;
