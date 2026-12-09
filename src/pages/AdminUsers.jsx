import React, { useState, useEffect } from 'react';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../context/ToastContext';
import { useAuth } from '../context/AuthContext';
import {
  FiUsers,
  FiSearch,
  FiShield,
  FiUserCheck,
  FiUserX,
  FiMail,
  FiPhone,
} from 'react-icons/fi';

const AdminUsers = () => {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  const [confirmModalOpen, setConfirmModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const { success, error } = useToast();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await api.get('/admin/users');
      setUsers(res.data);
    } catch (err) {
      console.error('Error loading users', err);
      error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleClick = (u) => {
    if (u.id === currentUser?.id) {
      error('You cannot deactivate your own administrative account.');
      return;
    }
    setSelectedUser(u);
    setConfirmModalOpen(true);
  };

  const confirmToggleStatus = async () => {
    if (!selectedUser) return;
    try {
      const res = await api.put(`/admin/users/${selectedUser.id}/toggle-status`);
      success(res.data.message);
      setConfirmModalOpen(false);
      fetchUsers();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to toggle account status');
    }
  };

  const filteredUsers = users.filter((u) => {
    if (roleFilter !== 'ALL' && u.role !== roleFilter) return false;
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      const matchName = u.fullName?.toLowerCase().includes(term);
      const matchEmail = u.email?.toLowerCase().includes(term);
      const matchOrg = u.orgName?.toLowerCase().includes(term);
      if (!matchName && !matchEmail && !matchOrg) return false;
    }
    return true;
  });

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            User Directory & Account Controls
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            View registered volunteers, organizers, and manage account activation states.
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
              placeholder="Search by name, email, or organization..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-blue-500"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold bg-white text-slate-700 w-full sm:w-auto"
            >
              <option value="ALL">All Roles</option>
              <option value="ROLE_VOLUNTEER">Volunteers</option>
              <option value="ROLE_ORGANIZER">Organizers</option>
              <option value="ROLE_ADMIN">Admins</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        {loading ? (
          <LoadingSpinner text="Loading user accounts..." />
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider">
                  <tr>
                    <th className="px-5 py-3.5">User</th>
                    <th className="px-5 py-3.5">Role</th>
                    <th className="px-5 py-3.5">Details</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Joined</th>
                    <th className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredUsers.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-blue-500 to-indigo-600 text-white font-bold flex items-center justify-center shrink-0">
                            {u.fullName?.charAt(0) || 'U'}
                          </div>
                          <div>
                            <p className="font-bold text-slate-900">{u.fullName}</p>
                            <p className="text-slate-500 text-[11px]">{u.email}</p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] uppercase tracking-wider ${
                            u.role === 'ROLE_ADMIN'
                              ? 'bg-purple-100 text-purple-800'
                              : u.role === 'ROLE_ORGANIZER'
                              ? 'bg-brand-blue-100 text-brand-blue-800'
                              : 'bg-brand-green-100 text-brand-green-800'
                          }`}
                        >
                          {u.role.replace('ROLE_', '')}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-slate-600 max-w-xs truncate">
                        {u.role === 'ROLE_ORGANIZER'
                          ? u.orgName || 'NGO Representative'
                          : u.headline || 'Active Volunteer'}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-semibold text-[11px] ${
                            u.enabled
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              u.enabled ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          ></span>
                          <span>{u.enabled ? 'Active' : 'Deactivated'}</span>
                        </span>
                      </td>

                      <td className="px-5 py-4 text-slate-500">
                        {new Date(u.createdAt).toLocaleDateString()}
                      </td>

                      <td className="px-5 py-4 text-right">
                        {u.id !== currentUser?.id ? (
                          <button
                            onClick={() => handleToggleClick(u)}
                            className={`px-3 py-1.5 rounded-xl font-bold text-xs transition-colors ${
                              u.enabled
                                ? 'border border-rose-200 text-rose-600 hover:bg-rose-50'
                                : 'border border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                            }`}
                          >
                            {u.enabled ? 'Deactivate' : 'Activate'}
                          </button>
                        ) : (
                          <span className="text-[11px] text-slate-400 italic">Current Admin</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Confirmation Modal */}
        <ConfirmModal
          isOpen={confirmModalOpen}
          title={selectedUser?.enabled ? 'Deactivate Account?' : 'Activate Account?'}
          message={
            selectedUser?.enabled
              ? `Are you sure you want to deactivate ${selectedUser?.fullName}'s account? They will no longer be able to log in or apply.`
              : `Activate account for ${selectedUser?.fullName}?`
          }
          confirmText={selectedUser?.enabled ? 'Yes, Deactivate' : 'Yes, Activate'}
          isDanger={selectedUser?.enabled}
          onConfirm={confirmToggleStatus}
          onCancel={() => setConfirmModalOpen(false)}
        />
      </main>
    </div>
  );
};

export default AdminUsers;
