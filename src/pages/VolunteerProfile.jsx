import React, { useState, useEffect } from 'react';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Sidebar from '../components/Sidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import {
  FiUser,
  FiPhone,
  FiMapPin,
  FiClock,
  FiCheck,
  FiPlus,
  FiHeart,
  FiSave,
} from 'react-icons/fi';

const VolunteerProfile = () => {
  const { user, fetchProfile } = useAuth();
  const { success, error } = useToast();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Form fields
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [headline, setHeadline] = useState('');
  const [bio, setBio] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [availability, setAvailability] = useState('FLEXIBLE');
  const [selectedSkillIds, setSelectedSkillIds] = useState([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState([]);

  // Data lookups
  const [availableSkills, setAvailableSkills] = useState([]);
  const [availableCategories, setAvailableCategories] = useState([]);
  const [customSkillName, setCustomSkillName] = useState('');

  useEffect(() => {
    const loadProfileAndOptions = async () => {
      try {
        setLoading(true);
        const [profileRes, skillsRes, catsRes] = await Promise.all([
          api.get('/volunteer/profile'),
          api.get('/skills'),
          api.get('/categories'),
        ]);

        const p = profileRes.data;
        setFullName(p.user?.fullName || user?.fullName || '');
        setPhoneNumber(p.user?.phoneNumber || '');
        setHeadline(p.headline || '');
        setBio(p.bio || '');
        setCity(p.city || '');
        setState(p.state || '');
        setAvailability(p.availability || 'FLEXIBLE');
        setSelectedSkillIds(p.skills ? p.skills.map((s) => s.id) : []);
        setSelectedCategoryIds(p.interests ? p.interests.map((c) => c.id) : []);

        setAvailableSkills(skillsRes.data);
        setAvailableCategories(catsRes.data);
      } catch (err) {
        console.error('Error loading profile', err);
        error('Failed to load profile details');
      } finally {
        setLoading(false);
      }
    };
    loadProfileAndOptions();
  }, [user]);

  const toggleSkill = (skillId) => {
    setSelectedSkillIds((prev) =>
      prev.includes(skillId) ? prev.filter((id) => id !== skillId) : [...prev, skillId]
    );
  };

  const toggleCategory = (catId) => {
    setSelectedCategoryIds((prev) =>
      prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId]
    );
  };

  const handleAddCustomSkill = async (e) => {
    e.preventDefault();
    if (!customSkillName.trim()) return;

    try {
      const res = await api.post('/skills', {
        name: customSkillName.trim(),
        category: 'Custom',
      });
      const newSkill = res.data;
      if (!availableSkills.some((s) => s.id === newSkill.id)) {
        setAvailableSkills((prev) => [...prev, newSkill]);
      }
      if (!selectedSkillIds.includes(newSkill.id)) {
        setSelectedSkillIds((prev) => [...prev, newSkill.id]);
      }
      setCustomSkillName('');
      success(`Skill "${newSkill.name}" added!`);
    } catch (err) {
      error('Failed to add custom skill');
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await api.put('/volunteer/profile', {
        fullName: fullName.trim(),
        phoneNumber: phoneNumber.trim(),
        headline: headline.trim(),
        bio: bio.trim(),
        location: city ? `${city}, ${state}`.trim() : '',
        city: city.trim(),
        state: state.trim(),
        availability,
        skillIds: selectedSkillIds,
        interestCategoryIds: selectedCategoryIds,
      });

      success('Profile and matching preferences updated successfully!');
      fetchProfile();
    } catch (err) {
      error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
        <Sidebar />
        <main className="flex-1 p-10"><LoadingSpinner text="Loading profile preferences..." /></main>
      </div>
    );
  }

  return (
    <div className="flex bg-slate-50 min-h-[calc(100vh-4rem)]">
      <Sidebar />

      <main className="flex-1 p-6 sm:p-10 max-w-5xl">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Skills & Matching Profile
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Your registered capabilities directly calibrate the smart matching algorithm.
            </p>
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white bg-brand-green-600 hover:bg-brand-green-700 shadow-md shadow-brand-green-500/20 transition-all disabled:opacity-50"
          >
            <FiSave className="w-4 h-4" />
            <span>{saving ? 'Saving...' : 'Save Changes'}</span>
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-8">
          {/* General Information Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">General Information</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Phone Number
                </label>
                <div className="relative">
                  <FiPhone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+1 555-0000"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Headline / Area of Passion
              </label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="e.g. Senior Frontend Engineer passionate about youth STEM education"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Bio & Community Experience
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Describe your background, volunteering history, and what inspires you..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
              ></textarea>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="San Francisco"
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
                  placeholder="CA"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Schedule Availability
                </label>
                <select
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-hidden focus:ring-2 focus:ring-brand-green-500 bg-white"
                >
                  <option value="FLEXIBLE">Flexible (Any time)</option>
                  <option value="WEEKENDS">Weekends Only</option>
                  <option value="WEEKDAYS">Weekdays</option>
                  <option value="EVENINGS">Weekday Evenings</option>
                </select>
              </div>
            </div>
          </div>

          {/* Skills Management Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900">Your Volunteer Skills</h3>
                <p className="text-xs text-slate-500">Select all skills you can contribute to causes.</p>
              </div>
              <span className="text-xs font-bold text-brand-green-700 bg-brand-green-50 px-2.5 py-1 rounded-full">
                {selectedSkillIds.length} Selected
              </span>
            </div>

            {/* Clickable Skill Pills */}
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

            {/* Add Custom Skill */}
            <div className="pt-4 border-t border-slate-100 flex items-center gap-2 max-w-sm">
              <input
                type="text"
                value={customSkillName}
                onChange={(e) => setCustomSkillName(e.target.value)}
                placeholder="Add other skill (e.g. SEO, CPR)..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-brand-green-500"
              />
              <button
                type="button"
                onClick={handleAddCustomSkill}
                className="shrink-0 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1"
              >
                <FiPlus className="w-3.5 h-3.5" />
                <span>Add</span>
              </button>
            </div>
          </div>

          {/* Cause Interests Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-base font-bold text-slate-900">Cause Interests & Passions</h3>
            <p className="text-xs text-slate-500">Causes in these categories will receive a 20% score boost in matching.</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
              {availableCategories.map((cat) => {
                const isSelected = selectedCategoryIds.includes(cat.id);
                return (
                  <label
                    key={cat.id}
                    className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-brand-blue-50/60 border-brand-blue-300 text-brand-blue-900 shadow-2xs'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xs font-bold">{cat.name}</span>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleCategory(cat.id)}
                      className="rounded border-slate-300 text-brand-blue-600 focus:ring-brand-blue-500"
                    />
                  </label>
                );
              })}
            </div>
          </div>
        </form>
      </main>
    </div>
  );
};

export default VolunteerProfile;
