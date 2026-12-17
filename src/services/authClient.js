import { createAuthClient } from 'better-auth/react';

/**
 * Client di Better Auth: parla con /api/auth/* del server (ADR 0005).
 * In sviluppo Vite inoltra /api al server (proxy in vite.config.js), quindi frontend e server
 * sembrano lo stesso sito e il cookie di sessione viaggia da solo.
 */
export const authClient = createAuthClient({
  baseURL: window.location.origin
});
