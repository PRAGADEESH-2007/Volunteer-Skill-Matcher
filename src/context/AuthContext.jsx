import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('token') || null);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProfile = useCallback(async () => {
    if (!token) {
      setProfile(null);
      setLoading(false);
      return;
    }
    try {
      const res = await api.get('/auth/me');
      setProfile(res.data);
      // Sync basic user state
      const updatedUser = {
        id: res.data.id,
        email: res.data.email,
        fullName: res.data.fullName,
        role: res.data.role,
        orgName: res.data.organizationProfile?.orgName || null,
      };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
    } catch (err) {
      console.error('Failed to fetch profile', err);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    const handleLogout = () => {
      setToken(null);
      setUser(null);
      setProfile(null);
    };
    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, []);

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    const authData = res.data;
    localStorage.setItem('token', authData.token);
    const userInfo = {
      id: authData.id,
      email: authData.email,
      fullName: authData.fullName,
      role: authData.role,
      orgName: authData.orgName,
    };
    localStorage.setItem('user', JSON.stringify(userInfo));
    setToken(authData.token);
    setUser(userInfo);
    // Fetch detailed profile
    try {
      const profileRes = await api.get('/auth/me', {
        headers: { Authorization: `Bearer ${authData.token}` },
      });
      setProfile(profileRes.data);
    } catch (e) {
      console.error(e);
    }
    return authData;
  };

  const register = async (formData) => {
    const res = await api.post('/auth/register', formData);
    const authData = res.data;
    localStorage.setItem('token', authData.token);
    const userInfo = {
      id: authData.id,
      email: authData.email,
      fullName: authData.fullName,
      role: authData.role,
      orgName: authData.orgName,
    };
    localStorage.setItem('user', JSON.stringify(userInfo));
    setToken(authData.token);
    setUser(userInfo);
    try {
      const profileRes = await api.get('/auth/me', {
        headers: { Authorization: `Bearer ${authData.token}` },
      });
      setProfile(profileRes.data);
    } catch (e) {
      console.error(e);
    }
    return authData;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    setProfile(null);
  };

  const isVolunteer = user?.role === 'ROLE_VOLUNTEER';
  const isOrganizer = user?.role === 'ROLE_ORGANIZER';
  const isAdmin = user?.role === 'ROLE_ADMIN';

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        profile,
        loading,
        login,
        register,
        logout,
        fetchProfile,
        isVolunteer,
        isOrganizer,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
