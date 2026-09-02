import React, { createContext, useState, useContext, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient.js';

/**
 * Contesto di autenticazione ClearMath.
 * Gestisce identita (utente/sessione) tramite Supabase Auth (email/password).
 * Il login e' opzionale: se Supabase non e' configurato, tutte le funzioni
 * restituiscono un errore leggibile senza mai lanciare eccezioni.
 */

const AuthContext = createContext();

const NOT_CONFIGURED_ERROR = 'Servizio di autenticazione non disponibile al momento.';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(isSupabaseConfigured);
  const [authError, setAuthError] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setUser(data.session?.user ?? null);
      setAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email, password) => {
    setAuthError(null);
    if (!isSupabaseConfigured) {
      setAuthError(NOT_CONFIGURED_ERROR);
      return { error: NOT_CONFIGURED_ERROR };
    }
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) setAuthError(error.message);
    return { error: error?.message ?? null };
  };

  const signIn = async (email, password) => {
    setAuthError(null);
    if (!isSupabaseConfigured) {
      setAuthError(NOT_CONFIGURED_ERROR);
      return { error: NOT_CONFIGURED_ERROR };
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
    return { error: error?.message ?? null };
  };

  const signOut = async () => {
    setAuthError(null);
    if (!isSupabaseConfigured) return { error: NOT_CONFIGURED_ERROR };
    const { error } = await supabase.auth.signOut();
    if (error) setAuthError(error.message);
    return { error: error?.message ?? null };
  };

  const resetPasswordForEmail = async (email) => {
    setAuthError(null);
    if (!isSupabaseConfigured) {
      setAuthError(NOT_CONFIGURED_ERROR);
      return { error: NOT_CONFIGURED_ERROR };
    }
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`
    });
    if (error) setAuthError(error.message);
    return { error: error?.message ?? null };
  };

  const updatePassword = async (newPassword) => {
    setAuthError(null);
    if (!isSupabaseConfigured) {
      setAuthError(NOT_CONFIGURED_ERROR);
      return { error: NOT_CONFIGURED_ERROR };
    }
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) setAuthError(error.message);
    return { error: error?.message ?? null };
  };

  const value = {
    user,
    session,
    authLoading,
    authError,
    isAuthAvailable: isSupabaseConfigured,
    signUp,
    signIn,
    signOut,
    resetPasswordForEmail,
    updatePassword
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext deve essere usato dentro AuthProvider');
  }
  return context;
}

export default AuthContext;
