import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../api/client';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import { useToast } from '../context/ToastContext';
import {
  FiArrowLeft,
  FiSave,
  FiCheck,
  FiGlobe,
  FiCalendar,
  FiUsers,
  FiAlertCircle,
} from 'react-icons/fi';

const CreateEditOpportunity = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { success, error } = useToast();

  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [availableSkills, setAvailableSkills] = useState([]);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [isRemote, setIsRemote] = useState(false);
  const [location, setLocation] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [selectedSkillIds, setSelectedSkillIds] = useState([]);
  const [minExperienceYears, setMinExperienceYears] = useState(0);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [volunteersNeeded, setVolunteersNeeded] = useState(5);
  const [urgency, setUrgency] = useState('MEDIUM');
  const [status, setStatus] = useState('PUBLISHED');

  useEffect(() => {
    const loadCategoriesAndSkills = async () => {
      try {
        const [catsRes, skillsRes] = await Promise.all([
          api.get('/categories'),
          api.get('/skills'),
        ]);
        setCategories(catsRes.data);
        setAvailableSkills(skillsRes.data);
        if (catsRes.data.length > 0 && !categoryId) {
          setCategoryId(catsRes.data[0].id);
        }

        // If edit mode, fetch current opportunity details
        if (isEdit) {
          setLoading(true);
          const oppRes = await api.get(`/opportunities/public/${id}`);
          const opp = oppRes.data;
          setTitle(opp.title);
          setDescription(opp.description);
          setCategoryId(opp.category?.id || '');
          setIsRemote(opp.remote || false);
          setLocation(opp.location || '');
          setCity(opp.city || '');
          setState(opp.state || '');
          setSelectedSkillIds(opp.requiredSkills ? opp.requiredSkills.map((s) => s.id) : []);
          setMinExperienceYears(opp.minExperienceYears || 0);
          setStartDate(opp.startDate || '');
          setEndDate(opp.endDate || '');
          setVolunteersNeeded(opp.volunteersNeeded || 5);
          setUrgency(opp.urgency || 'MEDIUM');
          setStatus(opp.status || 'PUBLISHED');
        }
      } catch (err) {
        console.error('Error loading opportunity form data', err);
        error('Failed to load form metadata');
      } finally {
        setLoading(false);
      }
    };

    loadCategoriesAndSkills();
  }, [id, isEdit]);

  const toggleSkill = (skillId) => {
    setSelectedSkillIds((prev) =>
      prev.includes(skillId) ? prev.filter((s) => s !== skillId) : [...prev, skillId]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !categoryId) {
      error('Please complete all required fields');
      return;
    }

    try {
      setLoading(true);
      const payload = {
        title: title.trim(),
        description: description.trim(),
        categoryId: Number(categoryId),
        isRemote,
        location: location.trim(),
        city: city.trim(),
        state: state.trim(),
        requiredSkillIds: selectedSkillIds,
        minExperienceYears: Number(minExperienceYears),
        startDate: startDate || null,
        endDate: endDate || null,
        volunteersNeeded: Number(volunteersNeeded),
        urgency,
        status,
      };

      if (isEdit) {
        await api.put(`/organizer/opportunities/${id}`, payload);
        success('Volunteering cause updated successfully!');
      } else {
        await api.post('/organizer/opportunities', payload);
        success('Volunteering cause published successfully!');
      }

      navigate('/organizer/opportunities');
    } catch (err) {
      error(err.response?.data?.message || 'Failed to save opportunity');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-4xl">
        <Link
          to="/organizer/opportunities"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 mb-6 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Causes</span>
        </Link>

        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
            {isEdit ? 'Edit Volunteering Cause' : 'Post a New Volunteering Cause'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Define requirements and required skills so our matching engine can recommend candidates.
          </p>
        </div>

        {loading ? (
          <LoadingSpinner text="Saving cause..." />
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Core Info Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-slate-900">Cause Details</h3>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Opportunity Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. STEM Tutor for Middle School Robotics Lab"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Cause Category *
                  </label>
                  <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 bg-white"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Urgency Priority Level
                  </label>
                  <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 bg-white"
                  >
                    <option value="LOW">Low Urgency</option>
                    <option value="MEDIUM">Medium Urgency</option>
                    <option value="HIGH">High Urgency</option>
                    <option value="URGENT">Urgent Relief</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Detailed Description & Mission Objectives *
                </label>
                <textarea
                  required
                  rows={5}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Outline key volunteer duties, project scope, requirements, and community impact..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 leading-relaxed"
                ></textarea>
              </div>
            </div>

            {/* Required Skills Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Required Skills</h3>
                  <p className="text-xs text-slate-500">Volunteers with these skills will receive top match rankings.</p>
                </div>
                <span className="text-xs font-bold text-brand-green-700 bg-brand-green-50 px-2.5 py-1 rounded-full">
                  {selectedSkillIds.length} Selected
                </span>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {availableSkills.map((skill) => {
                  const isSelected = selectedSkillIds.includes(skill.id);
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => toggleSkill(skill.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        isSelected
                          ? 'bg-brand-green-600 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {isSelected && <FiCheck className="w-3.5 h-3.5" />}
                      <span>{skill.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Location & Scheduling Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-base font-bold text-slate-900">Location & Schedule</h3>

              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
                <input
                  type="checkbox"
                  id="remoteCheckbox"
                  checked={isRemote}
                  onChange={(e) => setIsRemote(e.target.checked)}
                  className="rounded border-slate-300 text-brand-green-600 focus:ring-brand-green-500 w-4 h-4 cursor-pointer"
                />
                <label htmlFor="remoteCheckbox" className="text-xs sm:text-sm font-bold text-slate-800 cursor-pointer flex items-center gap-1.5">
                  <FiGlobe className="w-4 h-4 text-brand-blue-500" />
                  This is a Virtual / Remote Opportunity (Open nationwide)
                </label>
              </div>

              {!isRemote && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      Venue Address / Location
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. 500 Pine St, Community Ctr"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      City
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Seattle"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                      State / Region
                    </label>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      placeholder="WA"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Volunteers Needed (Capacity)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    value={volunteersNeeded}
                    onChange={(e) => setVolunteersNeeded(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>
              </div>
            </div>

            {/* Publishing Controls */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-700">Status:</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="px-3.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold bg-white text-slate-800"
                >
                  <option value="PUBLISHED">Published (Visible to all)</option>
                  <option value="DRAFT">Draft (Save for later)</option>
                  <option value="CLOSED">Closed</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-brand-green-600 hover:bg-brand-green-700 shadow-md shadow-brand-green-500/20 transition-all disabled:opacity-50"
              >
                <FiSave className="w-4 h-4" />
                <span>{isEdit ? 'Save Changes' : 'Publish Opportunity'}</span>
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default CreateEditOpportunity;
