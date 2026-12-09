import React, { useState, useEffect } from 'react';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import OpportunityCard from '../components/OpportunityCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { FiBookmark } from 'react-icons/fi';

const SavedOpportunities = () => {
  const [savedList, setSavedList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSaved = async () => {
    try {
      setLoading(true);
      const res = await api.get('/volunteer/saved');
      setSavedList(res.data);
    } catch (err) {
      console.error('Error fetching saved opportunities', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSaved();
  }, []);

  const handleBookmarkToggle = (oppId, isNowSaved) => {
    if (!isNowSaved) {
      setSavedList((prev) => prev.filter((o) => o.id !== oppId));
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            Saved Opportunities
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Bookmarked causes you are interested in exploring or applying to.
          </p>
        </div>

        {loading ? (
          <LoadingSpinner text="Loading your bookmarks..." />
        ) : savedList.length === 0 ? (
          <EmptyState
            icon={FiBookmark}
            title="No saved causes yet"
            description="Browse causes and click the bookmark icon on any opportunity card to save it for later."
            actionText="Browse Causes"
            actionLink="/opportunities"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedList.map((opp) => (
              <OpportunityCard
                key={opp.id}
                opportunity={opp}
                onBookmarkToggle={handleBookmarkToggle}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default SavedOpportunities;
