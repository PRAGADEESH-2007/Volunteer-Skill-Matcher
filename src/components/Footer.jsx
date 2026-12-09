import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiGithub, FiGlobe, FiShield, FiMail, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Col 1: About */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-green-600 to-brand-blue-500 flex items-center justify-center text-white">
                <FiHeart className="w-4 h-4 fill-current" />
              </div>
              <span className="text-lg font-bold text-slate-900">VolunteerMatch</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              An intelligent volunteer matching platform uniting skilled volunteers with high-impact community causes and registered non-profits.
            </p>
            <div className="flex items-center gap-2 text-xs text-brand-green-700 font-medium">
              <span className="w-2 h-2 rounded-full bg-brand-green-500 animate-pulse"></span>
              Live Matching Engine Online
            </div>
          </div>

          {/* Col 2: For Volunteers */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">For Volunteers</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/opportunities" className="hover:text-brand-green-600 transition-colors">Browse Opportunities</Link></li>
              <li><Link to="/register" className="hover:text-brand-green-600 transition-colors">Join as Volunteer</Link></li>
              <li><Link to="/volunteer/matches" className="hover:text-brand-green-600 transition-colors">Skill Match Algorithm</Link></li>
              <li><Link to="/volunteer/profile" className="hover:text-brand-green-600 transition-colors">Skills Verification</Link></li>
            </ul>
          </div>

          {/* Col 3: For Organizers */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">For NGOs & Organizers</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li><Link to="/register" className="hover:text-brand-green-600 transition-colors">Register Organization</Link></li>
              <li><Link to="/organizer/create-opportunity" className="hover:text-brand-green-600 transition-colors">Post a Volunteering Opportunity</Link></li>
              <li><Link to="/organizer/applicants" className="hover:text-brand-green-600 transition-colors">Candidate Review System</Link></li>
              <li><Link to="/organizer/dashboard" className="hover:text-brand-green-600 transition-colors">Impact Analytics</Link></li>
            </ul>
          </div>

          {/* Col 4: Platform Security & Tech */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-3">Enterprise Stack</h4>
            <p className="text-xs text-slate-500 mb-2">
              Powered by Spring Boot 3.3, MySQL 8, Spring Security JWT, and modern React 18.
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-medium text-slate-600">
              <span className="px-2 py-0.5 rounded bg-slate-100">Java 25</span>
              <span className="px-2 py-0.5 rounded bg-slate-100">Spring Boot 3</span>
              <span className="px-2 py-0.5 rounded bg-slate-100">MySQL 8.0</span>
              <span className="px-2 py-0.5 rounded bg-slate-100">React + Vite</span>
              <span className="px-2 py-0.5 rounded bg-slate-100">Tailwind CSS</span>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Volunteer Skill Matcher Platform. Final Year Engineering Full-Stack Project.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <FiShield className="w-3.5 h-3.5 text-brand-green-600" />
              Role-Based Access Control
            </span>
            <span className="flex items-center gap-1.5">
              <FiGlobe className="w-3.5 h-3.5 text-brand-blue-600" />
              Production Architecture
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
