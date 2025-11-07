import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService } from '../services/supabase/auth.service';
import { supabase } from '../services/supabase/supabaseClient';
import { SignUpData, SignInData, AuthState } from '../types';

interface AuthContextType extends AuthState {
  signUp: (data: SignUpData) => Promise<void>;
  signIn: (data: SignInData) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
    session: null,
    loading: true,
  });

  useEffect(() => {
    authService.getSession().then((session) => {
      setState({
        isAuthenticated: !!session,
        user: session?.user || null,
        session,
        loading: false,
      });
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setState({
          isAuthenticated: !!session,
          user: session?.user || null,
          session,
          loading: false,
        });
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signUp = async (data: SignUpData) => {
    setState((prev) => ({ ...prev, loading: true }));
    try {
      await authService.signUp(data);
    } finally {
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  const signIn = async (data: SignInData) => {
    setState((prev) => ({ ...prev, loading: true }));
    try {
      const authData = await authService.signIn(data);
      setState({
        isAuthenticated: true,
        user: authData.user,
        session: authData.session,
        loading: false,
      });
    } catch (error) {
      setState((prev) => ({ ...prev, loading: false }));
      throw error;
    }
  };

  const signOut = async () => {
    setState((prev) => ({ ...prev, loading: true }));
    try {
      await authService.signOut();
      setState({
        isAuthenticated: false,
        user: null,
        session: null,
        loading: false,
      });
    } catch (error) {
      setState((prev) => ({ ...prev, loading: false }));
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    await authService.resetPassword({ email });
  };

  return (
    <AuthContext.Provider value={{ ...state, signUp, signIn, signOut, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
};
