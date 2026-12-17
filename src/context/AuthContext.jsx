import React, { createContext, useState, useContext } from 'react';
import { authClient } from '../services/authClient.js';

/**
 * Contesto di autenticazione di Clear-Math (Better Auth, ADR 0005).
 * user contiene anche role ('student' | 'teacher') ed age: servono all'interfaccia
 * per mostrare o nascondere parti, ma il controllo vero lo fa sempre il server.
 * Il login resta facoltativo: senza account l'app funziona come ospite (studente).
 */

const AuthContext = createContext();

const SERVER_DOWN_ERROR = 'Servizio di autenticazione non raggiungibile. Riprova tra poco.';

/** Traduce gli errori di Better Auth più comuni; per gli altri usa il messaggio del server. */
function toItalian(error) {
  if (!error) return null;
  const byCode = {
    INVALID_EMAIL_OR_PASSWORD: 'Email o password non corretti.',
    USER_ALREADY_EXISTS: 'Esiste già un account con questa email.',
    USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL: 'Esiste già un account con questa email.',
    PASSWORD_TOO_SHORT: 'La password è troppo corta (almeno 8 caratteri).',
    INVALID_EMAIL: 'Email non valida.'
  };
  if (error.status === 429) return 'Troppi tentativi: aspetta qualche minuto e riprova.';
  return byCode[error.code] ?? error.message ?? SERVER_DOWN_ERROR;
}

export function AuthProvider({ children }) {
  const { data: session, isPending, error: sessionError } = authClient.useSession();
  const [authError, setAuthError] = useState(null);

  // Esegue una chiamata a Better Auth e restituisce { error } con un messaggio leggibile
  const run = async (call) => {
    setAuthError(null);
    try {
      const { error } = await call();
      const message = toItalian(error);
      if (message) setAuthError(message);
      return { error: message };
    } catch {
      setAuthError(SERVER_DOWN_ERROR);
      return { error: SERVER_DOWN_ERROR };
    }
  };

  /** Registrazione: ruolo, età e conferma del genitore vengono controllati anche dal server. */
  const signUp = ({ name, email, password, role, age, parentalConsent }) =>
    run(() => authClient.signUp.email({ name, email, password, role, age, parentalConsent }));

  const signIn = (email, password) => run(() => authClient.signIn.email({ email, password }));

  const signOut = () => run(() => authClient.signOut());

  const value = {
    user: session?.user ?? null,
    authLoading: isPending,
    authError,
    // false solo se il server non risponde
    isAuthAvailable: !sessionError,
    signUp,
    signIn,
    signOut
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
