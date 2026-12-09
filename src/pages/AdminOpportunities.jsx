import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../context/ToastContext';
import {
  FiShield,
  FiSearch,
  FiTrash2,
  FiExternalLink,
  FiLayers,
} from 'react-icons/fi';

const AdminOpportunities = () => {
  const [opportunities, setOpportunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedOppId, setSelectedOppId] = useState(null);

  const { success, error } = useToast();

  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/opportunities');
      setOpportunities(res.data);
    } catch (err) {
      console.error('Error fetching admin opportunities', err);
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
      await api.patch(`/admin/opportunities/${opp.id}/status?status=${nextStatus}`);
      success(`Opportunity status updated to ${nextStatus}`);
      fetchOpportunities();
    } catch (err) {
      error('Failed to update status');
    }
  };

  const handleDeleteClick = (id) => {
    setSelectedOppId(id);
    setDeleteModalOpen(true);
  };

  const confirmDelete = async () => {
    if (!selectedOppId) return;
    try {
      await api.delete(`/admin/opportunities/${selectedOppId}`);
      success('Opportunity removed by administrator');
      setDeleteModalOpen(false);
      fetchOpportunities();
    } catch (err) {
      error('Failed to delete opportunity');
    }
  };

  const filtered = opportunities.filter((o) => {
    if (statusFilter !== 'ALL' && o.status !== statusFilter) return false;
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchTitle = o.title?.toLowerCase().includes(term);
      const matchOrg = o.organizationName?.toLowerCase().includes(term);
      if (!matchTitle && !matchOrg) return false;
    }
    return true;
  });

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Opportunities Moderation
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Audit and moderate all volunteer opportunities published by non-profits and organizers.
          </p>
        </div>

        {/* Filter & Search Bar */}
        <div className="mb-6 p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="w-full sm:max-w-md relative">
            <FiSearch className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title or organization..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white text-slate-700 w-full sm:w-auto"
            >
              <option value="ALL">All Statuses</option>
              <option value="PUBLISHED">Published</option>
              <option value="CLOSED">Closed</option>
              <option value="DRAFT">Draft</option>
            </select>
          </div>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading opportunities..." />
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3.5">Title & Organization</th>
                    <th className="px-5 py-3.5">Category</th>
                    <th className="px-5 py-3.5">Capacity</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Moderation Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((opp) => (
                    <tr key={opp.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-5 py-4 max-w-sm">
                        <p className="font-bold text-slate-900 leading-snug">
                          <Link to={`/opportunities/${opp.id}`} className="hover:underline">
                            {opp.title}
                          </Link>
                        </p>
                        <p className="text-slate-500 text-[11px] mt-0.5">{opp.organizationName}</p>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-[11px] font-semibold text-brand-blue-700 bg-brand-blue-50 px-2.5 py-0.5 rounded-full">
                          {opp.category?.name}
                        </span>
                      </td>

                      <td className="px-5 py-4 font-medium text-slate-700">
                        {opp.volunteersAcceptedCount || 0} / {opp.volunteersNeeded} spots
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider ${
                            opp.status === 'PUBLISHED'
                              ? 'bg-emerald-100 text-emerald-800'
                              : opp.status === 'CLOSED'
                              ? 'bg-slate-100 text-slate-700'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {opp.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleToggleStatus(opp)}
                            className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50 text-slate-700"
                          >
                            {opp.status === 'PUBLISHED' ? 'Close' : 'Publish'}
                          </button>

                          <button
                            onClick={() => handleDeleteClick(opp.id)}
                            className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
                            title="Delete Opportunity"
                          >
                            <FiTrash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        <ConfirmModal
          isOpen={deleteModalOpen}
          title="Delete Cause (Admin Moderation)?"
          message="Are you sure you want to remove this opportunity? It will be permanently removed from public search and all registered applications will be cleared."
          confirmText="Yes, Remove"
          isDanger={true}
          onConfirm={confirmDelete}
          onCancel={() => setDeleteModalOpen(false)}
        />
      </main>
    </div>
  );
};

export default AdminOpportunities;
