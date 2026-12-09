import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiGrid,
  FiZap,
  FiFileText,
  FiBookmark,
  FiUser,
  FiPlusSquare,
  FiUsers,
  FiBriefcase,
  FiBarChart2,
  FiShield,
  FiActivity,
  FiLayers,
} from 'react-icons/fi';

const Sidebar = () => {
  const { user, isVolunteer, isOrganizer, isAdmin } = useAuth();

  const volunteerLinks = [
    { to: '/volunteer/dashboard', label: 'Overview', icon: FiGrid },
    { to: '/volunteer/matches', label: 'Smart Matches', icon: FiZap, badge: 'AI' },
    { to: '/volunteer/applications', label: 'My Applications', icon: FiFileText },
    { to: '/volunteer/saved', label: 'Saved Causes', icon: FiBookmark },
    { to: '/volunteer/profile', label: 'Skills & Profile', icon: FiUser },
  ];

  const organizerLinks = [
    { to: '/organizer/dashboard', label: 'Dashboard', icon: FiGrid },
    { to: '/organizer/opportunities', label: 'My Causes', icon: FiLayers },
    { to: '/organizer/create-opportunity', label: 'Create Cause', icon: FiPlusSquare },
    { to: '/organizer/applicants', label: 'Applicants', icon: FiUsers },
    { to: '/organizer/profile', label: 'Organization Info', icon: FiBriefcase },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', label: 'Platform Stats', icon: FiBarChart2 },
    { to: '/admin/users', label: 'User Directory', icon: FiUsers },
    { to: '/admin/opportunities', label: 'Causes Moderation', icon: FiShield },
  ];

  let links = [];
  if (isVolunteer) links = volunteerLinks;
  else if (isOrganizer) links = organizerLinks;
  else if (isAdmin) links = adminLinks;

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-[calc(100vh-4rem)] flex flex-col shrink-0">
      <div className="p-5 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-green-600 to-brand-blue-500 text-white flex items-center justify-center font-bold text-sm shadow-sm">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div className="overflow-hidden">
            <h4 className="text-sm font-semibold text-slate-900 truncate">{user?.fullName}</h4>
            <span className="text-xs font-medium text-brand-green-700 bg-brand-green-50 px-2 py-0.5 rounded-full inline-block">
              {isVolunteer ? 'Volunteer' : isOrganizer ? 'Organizer' : 'Platform Admin'}
            </span>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3.5 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-green-50 to-brand-blue-50 text-brand-green-800 border-l-4 border-brand-green-600 font-semibold shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-slate-400 group-hover:text-slate-600" />
                <span>{link.label}</span>
              </div>
              {link.badge && (
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-brand-green-600 text-white">
                  {link.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Sidebar Quick Tip Card */}
      <div className="p-4 m-3.5 bg-gradient-to-br from-brand-blue-50 to-brand-green-50 rounded-2xl border border-brand-blue-100/60 text-xs text-slate-600">
        <p className="font-semibold text-slate-800 mb-1 flex items-center gap-1.5">
          <FiActivity className="w-3.5 h-3.5 text-brand-blue-600" />
          Pro-Tip
        </p>
        <p className="text-[11px] leading-relaxed text-slate-600">
          Keep your skills and availability updated to receive up to 98% accurate cause recommendations.
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
