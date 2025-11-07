import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { userService } from '../services/supabase/user.service';
import { useAuthContext } from './AuthContext';
import { User, UpdateProfileData } from '../types';

interface UserContextType {
  profile: User | null;
  loading: boolean;
  updateProfile: (updates: UpdateProfileData) => Promise<void>;
  uploadProfileImage: (file: File | Blob) => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const { user, isAuthenticated } = useAuthContext();
  const [profile, setProfile] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);

  const loadProfile = async () => {
    if (!user?.id) return;
    
    setLoading(true);
    try {
      const data = await userService.getProfile(user.id);
      setProfile(data);
    } catch (error) {
      console.error('Error loading profile:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated && user) {
      loadProfile();
    } else {
      setProfile(null);
    }
  }, [isAuthenticated, user]);

  const updateProfile = async (updates: UpdateProfileData) => {
    if (!user?.id) throw new Error('User not authenticated');
    
    setLoading(true);
    try {
      const data = await userService.updateProfile(user.id, updates);
      setProfile(data);
    } finally {
      setLoading(false);
    }
  };

  const uploadProfileImage = async (file: File | Blob) => {
    if (!user?.id) throw new Error('User not authenticated');
    
    setLoading(true);
    try {
      const data = await userService.uploadProfileImage(user.id, file);
      setProfile(data);
    } finally {
      setLoading(false);
    }
  };

  const refreshProfile = async () => {
    await loadProfile();
  };

  return (
    <UserContext.Provider value={{ profile, loading, updateProfile, uploadProfileImage, refreshProfile }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserContext = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUserContext must be used within UserProvider');
  }
  return context;
};
