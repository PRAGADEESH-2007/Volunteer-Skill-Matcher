import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  FiHeart,
  FiUser,
  FiLogOut,
  FiCompass,
  FiMenu,
  FiX,
  FiBriefcase,
  FiShield,
  FiCheckCircle,
  FiBookmark,
  FiPlusCircle,
} from 'react-icons/fi';

const Navbar = () => {
  const { user, logout, isVolunteer, isOrganizer, isAdmin } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Brand Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-green-600 to-brand-blue-500 flex items-center justify-center text-white shadow-md shadow-brand-green-500/20 group-hover:scale-105 transition-transform">
                <FiHeart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <span className="text-xl font-bold bg-gradient-to-r from-slate-900 via-brand-green-700 to-brand-blue-600 bg-clip-text text-transparent">
                  VolunteerMatch
                </span>
                <span className="hidden sm:inline-block ml-1.5 text-xs font-semibold uppercase tracking-wider text-brand-green-700 bg-brand-green-50 px-2 py-0.5 rounded-full border border-brand-green-200">
                  Platform
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex md:ml-8 md:space-x-1">
              <Link
                to="/opportunities"
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive('/opportunities')
                    ? 'text-brand-green-700 bg-brand-green-50'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                Browse Causes
              </Link>

              {isVolunteer && (
                <>
                  <Link
                    to="/volunteer/dashboard"
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/volunteer/dashboard')
                        ? 'text-brand-green-700 bg-brand-green-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    Dashboard
                  </Link>
                  <Link
                    to="/volunteer/matches"
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/volunteer/matches')
                        ? 'text-brand-green-700 bg-brand-green-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    Smart Matches
                  </Link>
                  <Link
                    to="/volunteer/applications"
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/volunteer/applications')
                        ? 'text-brand-green-700 bg-brand-green-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    My Applications
                  </Link>
                </>
              )}

              {isOrganizer && (
                <>
                  <Link
                    to="/organizer/dashboard"
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/organizer/dashboard')
                        ? 'text-brand-green-700 bg-brand-green-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    Organizer Hub
                  </Link>
                  <Link
                    to="/organizer/opportunities"
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/organizer/opportunities')
                        ? 'text-brand-green-700 bg-brand-green-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    My Postings
                  </Link>
                  <Link
                    to="/organizer/applicants"
                    className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive('/organizer/applicants')
                        ? 'text-brand-green-700 bg-brand-green-50'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    Applicants
                  </Link>
                </>
              )}

              {isAdmin && (
                <Link
                  to="/admin/dashboard"
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive('/admin/dashboard')
                      ? 'text-brand-blue-700 bg-brand-blue-50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  Admin Portal
                </Link>
              )}
            </div>
          </div>

          {/* Right Header Controls */}
          <div className="hidden md:flex items-center gap-3">
            {isOrganizer && (
              <Link
                to="/organizer/create-opportunity"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium bg-brand-green-600 hover:bg-brand-green-700 text-white shadow-sm transition-all"
              >
                <FiPlusCircle className="w-4 h-4" />
                <span>Post Cause</span>
              </Link>
            )}

            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                  className="flex items-center gap-2.5 p-1.5 pl-2.5 rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all text-left"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-green-500 to-brand-blue-500 text-white font-semibold flex items-center justify-center text-xs shadow-inner">
                    {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <div className="hidden lg:block text-xs leading-tight">
                    <p className="font-semibold text-slate-800 truncate max-w-[120px]">{user.fullName}</p>
                    <p className="text-slate-500 capitalize">{user.role?.replace('ROLE_', '').toLowerCase()}</p>
                  </div>
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div
                    className="absolute right-0 mt-2 w-56 rounded-xl bg-white shadow-xl border border-slate-100 py-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                    onMouseLeave={() => setUserDropdownOpen(false)}
                  >
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-xs font-medium text-slate-500">Signed in as</p>
                      <p className="text-sm font-semibold text-slate-900 truncate">{user.email}</p>
                      <span className="inline-block mt-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {user.role}
                      </span>
                    </div>

                    {isVolunteer && (
                      <>
                        <Link
                          to="/volunteer/profile"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          <FiUser className="w-4 h-4 text-slate-400" />
                          <span>My Skills & Profile</span>
                        </Link>
                        <Link
                          to="/volunteer/saved"
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                        >
                          <FiBookmark className="w-4 h-4 text-slate-400" />
                          <span>Saved Opportunities</span>
                        </Link>
                      </>
                    )}

                    {isOrganizer && (
                      <Link
                        to="/organizer/profile"
                        onClick={() => setUserDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
                      >
                        <FiBriefcase className="w-4 h-4 text-slate-400" />
                        <span>Organization Profile</span>
                      </Link>
                    )}

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 border-t border-slate-100 mt-1"
                    >
                      <FiLogOut className="w-4 h-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2.5">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-white bg-brand-green-600 hover:bg-brand-green-700 shadow-sm shadow-brand-green-500/20 transition-all"
                >
                  Join as Volunteer
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              {mobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 pt-2 pb-4 space-y-1">
          <Link
            to="/opportunities"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
          >
            Browse Causes
          </Link>

          {isVolunteer && (
            <>
              <Link
                to="/volunteer/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
              >
                Volunteer Dashboard
              </Link>
              <Link
                to="/volunteer/matches"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
              >
                Smart Matches
              </Link>
              <Link
                to="/volunteer/applications"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
              >
                My Applications
              </Link>
              <Link
                to="/volunteer/profile"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
              >
                My Profile
              </Link>
            </>
          )}

          {isOrganizer && (
            <>
              <Link
                to="/organizer/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
              >
                Organizer Hub
              </Link>
              <Link
                to="/organizer/opportunities"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
              >
                My Opportunities
              </Link>
              <Link
                to="/organizer/applicants"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-100"
              >
                Applicants
              </Link>
              <Link
                to="/organizer/create-opportunity"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-base font-medium text-brand-green-700 bg-brand-green-50"
              >
                + Post New Cause
              </Link>
            </>
          )}

          {isAdmin && (
            <Link
              to="/admin/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-base font-medium text-brand-blue-700 bg-brand-blue-50"
            >
              Admin Portal
            </Link>
          )}

          {user ? (
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center px-3 mb-2">
                <div className="text-sm">
                  <p className="font-semibold text-slate-800">{user.fullName}</p>
                  <p className="text-xs text-slate-500">{user.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="w-full text-left px-3 py-2 rounded-lg text-base font-medium text-rose-600 hover:bg-rose-50"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-slate-100 flex flex-col gap-2">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-2.5 rounded-lg bg-brand-green-600 text-white text-sm font-semibold hover:bg-brand-green-700"
              >
                Join as Volunteer
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
