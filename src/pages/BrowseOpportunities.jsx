import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/client';
import OpportunityCard from '../components/OpportunityCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { FiSearch, FiFilter, FiGlobe, FiRotateCcw, FiLayers } from 'react-icons/fi';

const BrowseOpportunities = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || '';

  const [opportunities, setOpportunities] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [sortBy, setSortBy] = useState('match'); // match, newest, urgency
  const [loading, setLoading] = useState(true);

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await api.get('/categories');
        setCategories(res.data);
      } catch (err) {
        console.error('Error fetching categories', err);
      }
    };
    fetchCategories();
  }, []);

  // Fetch opportunities
  const fetchOpportunities = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (search.trim()) params.search = search.trim();
      if (selectedCategory) params.category = selectedCategory;
      if (remoteOnly) params.remote = true;

      const res = await api.get('/opportunities/public', { params });
      let data = res.data;

      // Sorting
      if (sortBy === 'match') {
        data.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
      } else if (sortBy === 'newest') {
        data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      } else if (sortBy === 'urgency') {
        const priority = { URGENT: 4, HIGH: 3, MEDIUM: 2, LOW: 1 };
        data.sort((a, b) => (priority[b.urgency] || 0) - (priority[a.urgency] || 0));
      }

      setOpportunities(data);
    } catch (err) {
      console.error('Failed to load opportunities', err);
    } finally {
      setLoading(false);
    }
  }, [search, selectedCategory, remoteOnly, sortBy]);

  useEffect(() => {
    fetchOpportunities();
  }, [fetchOpportunities]);

  const handleResetFilters = () => {
    setSearch('');
    setSelectedCategory('');
    setRemoteOnly(false);
    setSortBy('match');
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full min-h-[calc(100vh-10rem)]">
      {/* Title & Filters Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Browse Volunteer Opportunities
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Discover causes matching your skills, schedule availability, and passions.
        </p>

        {/* Filter Bar Card */}
        <div className="mt-6 p-4 sm:p-5 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <FiSearch className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by title, required skill, or city..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Category Select */}
            <div className="md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 focus:border-transparent transition-all bg-white text-slate-700"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 focus:border-transparent transition-all bg-white text-slate-700"
              >
                <option value="match">Smart Match %</option>
                <option value="newest">Recently Added</option>
                <option value="urgency">Urgency Priority</option>
              </select>
            </div>

            {/* Reset Button */}
            <div className="md:col-span-2 flex items-center">
              <button
                type="button"
                onClick={handleResetFilters}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600 transition-colors"
              >
                <FiRotateCcw className="w-3.5 h-3.5 text-slate-400" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Quick Checkboxes & Category Pills */}
          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-slate-700 select-none">
                <input
                  type="checkbox"
                  checked={remoteOnly}
                  onChange={(e) => setRemoteOnly(e.target.checked)}
                  className="rounded border-slate-300 text-brand-green-600 focus:ring-brand-green-500"
                />
                <span className="flex items-center gap-1">
                  <FiGlobe className="w-3.5 h-3.5 text-brand-blue-500" />
                  Remote / Virtual Only
                </span>
              </label>
            </div>

            <p className="text-xs font-medium text-slate-500">
              Showing <span className="font-bold text-slate-800">{opportunities.length}</span> opportunities
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Opportunities */}
      {loading ? (
        <LoadingSpinner text="Searching volunteer causes..." />
      ) : opportunities.length === 0 ? (
        <EmptyState
          icon={FiLayers}
          title="No causes match your criteria"
          description="Try loosening your search terms or unchecking filters to see more results."
          actionText="Reset All Filters"
          onAction={handleResetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {opportunities.map((opp) => (
            <OpportunityCard key={opp.id} opportunity={opp} />
          ))}
        </div>
      )}
    </div>
  );
};

export default BrowseOpportunities;
