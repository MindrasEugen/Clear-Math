import React, { useState, useEffect } from 'react';
import { Form, Button, Alert, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext.jsx';
import { supabase, isSupabaseConfigured } from '../services/supabaseClient.js';

/**
 * Pagina di reset password, con due fasi sulla stessa route:
 * - richiesta email di reset (nessuna sessione di recovery attiva)
 * - inserimento nuova password (arrivando dal link ricevuto via email,
 *   evento PASSWORD_RECOVERY, sessione temporanea gia' presente)
 */
export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const { resetPasswordForEmail, updatePassword, authError, isAuthAvailable } = useAuthContext();
  const [isRecoveryMode, setIsRecoveryMode] = useState(false);

  const [email, setEmail] = useState('');
  const [requestSent, setRequestSent] = useState(false);
  const [requestSubmitting, setRequestSubmitting] = useState(false);

  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [mismatchError, setMismatchError] = useState(null);
  const [updateSubmitting, setUpdateSubmitting] = useState(false);
  const [updateDone, setUpdateDone] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'PASSWORD_RECOVERY') setIsRecoveryMode(true);
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleRequestSubmit = async (event) => {
    event.preventDefault();
    setRequestSubmitting(true);
    const { error } = await resetPasswordForEmail(email);
    setRequestSubmitting(false);
    if (!error) setRequestSent(true);
  };

  const handleUpdateSubmit = async (event) => {
    event.preventDefault();
    setMismatchError(null);
    if (newPassword !== confirmPassword) {
      setMismatchError('Le due password non coincidono.');
      return;
    }
    setUpdateSubmitting(true);
    const { error } = await updatePassword(newPassword);
    setUpdateSubmitting(false);
    if (!error) setUpdateDone(true);
  };

  if (updateDone) {
    return (
      <Card className="p-4 shadow-sm">
        <h1 className="h4 mb-3">Password aggiornata</h1>
        <p>La tua password è stata aggiornata con successo.</p>
        <Button variant="primary" onClick={() => navigate('/dashboard')}>Vai alla Dashboard</Button>
      </Card>
    );
  }

  if (isRecoveryMode) {
    return (
      <Card className="p-4 shadow-sm">
        <h1 className="h4 mb-3">Imposta una nuova password</h1>
        {mismatchError && <Alert variant="danger">{mismatchError}</Alert>}
        {authError && <Alert variant="danger">{authError}</Alert>}
        <Form onSubmit={handleUpdateSubmit}>
          <Form.Group className="mb-3" controlId="newPassword">
            <Form.Label>Nuova password</Form.Label>
            <Form.Control
              type="password"
              required
              minLength={6}
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              autoComplete="new-password"
            />
          </Form.Group>
          <Form.Group className="mb-3" controlId="confirmNewPassword">
            <Form.Label>Conferma nuova password</Form.Label>
            <Form.Control
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
            />
          </Form.Group>
          <Button type="submit" variant="primary" className="w-100" disabled={updateSubmitting}>
            {updateSubmitting ? 'Salvataggio...' : 'Salva nuova password'}
          </Button>
        </Form>
      </Card>
    );
  }

  if (requestSent) {
    return (
      <Card className="p-4 shadow-sm">
        <h1 className="h4 mb-3">Controlla la tua email</h1>
        <p>Se esiste un account per <strong>{email}</strong>, ti abbiamo inviato un link per reimpostare la password.</p>
        <Button variant="primary" onClick={() => navigate('/login')}>Torna al login</Button>
      </Card>
    );
  }

  return (
    <Card className="p-4 shadow-sm">
      <h1 className="h4 mb-3">Password dimenticata</h1>

      {!isAuthAvailable && (
        <Alert variant="warning">Il servizio non è al momento disponibile.</Alert>
      )}
      {authError && <Alert variant="danger">{authError}</Alert>}

      <Form onSubmit={handleRequestSubmit}>
        <Form.Group className="mb-3" controlId="resetEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </Form.Group>
        <Button type="submit" variant="primary" className="w-100 mb-3" disabled={requestSubmitting || !isAuthAvailable}>
          {requestSubmitting ? 'Invio in corso...' : 'Invia email di reset'}
        </Button>
      </Form>

      <Button variant="link" className="p-0" onClick={() => navigate('/login')}>
        Torna al login
      </Button>
    </Card>
  );
}
