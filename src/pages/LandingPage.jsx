import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/client';
import OpportunityCard from '../components/OpportunityCard';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  FiSearch,
  FiArrowRight,
  FiHeart,
  FiZap,
  FiShield,
  FiUsers,
  FiCheckCircle,
  FiAward,
  FiGlobe,
  FiSmile,
} from 'react-icons/fi';

const LandingPage = () => {
  const { user, isVolunteer } = useAuth();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadLandingData = async () => {
      try {
        const [oppsRes, catsRes] = await Promise.all([
          api.get('/opportunities/public/featured'),
          api.get('/categories'),
        ]);
        setFeatured(oppsRes.data);
        setCategories(catsRes.data);
      } catch (err) {
        console.error('Error loading landing data', err);
      } finally {
        setLoading(false);
      }
    };
    loadLandingData();
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/opportunities?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate('/opportunities');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 gradient-hero border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto">
            {/* Pill Header */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-green-50 border border-brand-green-200/80 text-brand-green-800 text-xs font-semibold mb-6 shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-brand-green-500 animate-pulse"></span>
              <span>Intelligent Volunteer Matching Platform</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              Match Your Skills With{' '}
              <span className="bg-gradient-to-r from-brand-green-600 to-brand-blue-600 bg-clip-text text-transparent">
                Causes That Matter
              </span>
            </h1>

            <p className="mt-5 text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Connect directly with verified NGOs, nonprofits, and community initiatives based on your unique talents, schedule availability, and passion.
            </p>

            {/* Live Search Bar */}
            <form onSubmit={handleSearchSubmit} className="mt-8 max-w-2xl mx-auto">
              <div className="relative flex items-center bg-white rounded-2xl shadow-xl shadow-slate-200/60 border border-slate-200 p-2 focus-within:ring-2 focus-within:ring-brand-green-500 focus-within:border-transparent transition-all">
                <FiSearch className="w-5 h-5 text-slate-400 ml-3 shrink-0" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search by skill (e.g. React, Teaching, First Aid) or cause..."
                  className="w-full px-3 py-2 text-sm sm:text-base text-slate-800 placeholder:text-slate-400 focus:outline-hidden"
                />
                <button
                  type="submit"
                  className="shrink-0 px-5 py-3 rounded-xl bg-brand-green-600 hover:bg-brand-green-700 text-white text-sm font-bold shadow-md shadow-brand-green-500/20 transition-all"
                >
                  Find Causes
                </button>
              </div>
            </form>

            {/* Quick Action Badges */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-500">
              <span className="flex items-center gap-1.5">
                <FiCheckCircle className="w-4 h-4 text-brand-green-600" />
                Verified Non-Profits
              </span>
              <span className="flex items-center gap-1.5">
                <FiZap className="w-4 h-4 text-brand-blue-600" />
                Smart Algorithmic Matching
              </span>
              <span className="flex items-center gap-1.5">
                <FiGlobe className="w-4 h-4 text-emerald-600" />
                Remote & Local Opportunities
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats Banner */}
      <section className="bg-white border-b border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-100">
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-green-700">100%</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600">Free For Volunteers & NGOs</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-100">
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-blue-700">98%</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600">Matching Accuracy</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-100">
              <p className="text-3xl sm:text-4xl font-extrabold text-slate-800">500+</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600">Verified Impact Hours</p>
            </div>
            <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-100">
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-green-600">6+</p>
              <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-600">Cause Categories</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Causes Section */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-green-700 bg-brand-green-50 px-2.5 py-0.5 rounded-full">
              Explore Urgent Causes
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
              Featured Volunteering Opportunities
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              High-priority community initiatives actively seeking skills right now.
            </p>
          </div>
          <Link
            to="/opportunities"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-green-700 hover:text-brand-green-800 transition-colors"
          >
            <span>View All Causes</span>
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading opportunities..." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.slice(0, 6).map((opp) => (
              <OpportunityCard key={opp.id} opportunity={opp} />
            ))}
          </div>
        )}
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-blue-700 bg-brand-blue-50 px-2.5 py-0.5 rounded-full">
              Simple 3-Step Process
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
              How VolunteerMatch Works
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Bridging talented individuals with community non-profits with complete transparency and ease.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-brand-green-100 text-brand-green-700 flex items-center justify-center font-extrabold text-lg mb-4">
                1
              </div>
              <h3 className="text-base font-bold text-slate-900">Build Your Skill Profile</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Add your skills (from web development to first aid and tutoring), interests, city location, and weekday or weekend availability.
              </p>
            </div>

            {/* Step 2 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-brand-blue-100 text-brand-blue-700 flex items-center justify-center font-extrabold text-lg mb-4">
                2
              </div>
              <h3 className="text-base font-bold text-slate-900">Smart Algorithm Matches</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Our weighted 4-factor scoring matches your capabilities with NGO requirements and ranks opportunities by % compatibility.
              </p>
            </div>

            {/* Step 3 */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center text-center">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-extrabold text-lg mb-4">
                3
              </div>
              <h3 className="text-base font-bold text-slate-900">Apply & Create Impact</h3>
              <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                Submit 1-click applications with customized notes. Track reviews, get accepted, and log your meaningful community service hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cause Categories Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Explore Causes By Category
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Find the social missions that resonate most with your personal values.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/opportunities?category=${encodeURIComponent(cat.name)}`}
              className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-brand-green-400 hover:shadow-md transition-all text-center flex flex-col items-center justify-center group"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-brand-green-50 text-slate-600 group-hover:text-brand-green-600 flex items-center justify-center mb-2.5 transition-colors">
                <FiHeart className="w-5 h-5" />
              </div>
              <h4 className="text-xs font-bold text-slate-800 group-hover:text-brand-green-700 transition-colors">
                {cat.name}
              </h4>
            </Link>
          ))}
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-16 bg-gradient-to-r from-brand-green-700 via-brand-green-800 to-brand-blue-800 text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Ready to Put Your Talents Into Action?
          </h2>
          <p className="mt-4 text-base text-brand-green-100 max-w-xl mx-auto">
            Join hundreds of volunteers making an everyday difference, or register your organization to find dedicated team members today.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/register"
              className="px-6 py-3.5 rounded-xl font-bold bg-white text-brand-green-900 hover:bg-brand-green-50 shadow-lg shadow-black/10 transition-all text-sm"
            >
              Get Started as Volunteer
            </Link>
            <Link
              to="/opportunities"
              className="px-6 py-3.5 rounded-xl font-bold bg-brand-green-900/60 hover:bg-brand-green-900 border border-brand-green-400/30 text-white transition-all text-sm"
            >
              Browse Open Causes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
