import React, { useState } from 'react';
import { Form, Button, Alert, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext.jsx';

/**
 * Pagina di registrazione (email/password). Dopo la signup, se il progetto
 * Supabase richiede la conferma email, l'utente non ottiene subito una
 * sessione: mostriamo un messaggio invece di assumere un login automatico.
 */
export default function SignupPage() {
  const navigate = useNavigate();
  const { signUp, authError, isAuthAvailable } = useAuthContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [signupDone, setSignupDone] = useState(false);
  const [mismatchError, setMismatchError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMismatchError(null);
    if (password !== confirmPassword) {
      setMismatchError('Le due password non coincidono.');
      return;
    }
    setSubmitting(true);
    const { error } = await signUp(email, password);
    setSubmitting(false);
    if (!error) setSignupDone(true);
  };

  if (signupDone) {
    return (
      <Card className="p-4 shadow-sm">
        <h1 className="h4 mb-3">Controlla la tua email</h1>
        <p>Ti abbiamo inviato un’email a <strong>{email}</strong> per confermare il tuo account. Una volta confermato potrai accedere.</p>
        <Button variant="primary" onClick={() => navigate('/login')}>Vai al login</Button>
      </Card>
    );
  }

  return (
    <Card className="p-4 shadow-sm">
      <h1 className="h4 mb-3">Crea un account</h1>

      {!isAuthAvailable && (
        <Alert variant="warning">
          Il servizio di registrazione non è al momento disponibile. Puoi comunque usare l’app senza account.
        </Alert>
      )}

      {mismatchError && <Alert variant="danger">{mismatchError}</Alert>}
      {authError && <Alert variant="danger">{authError}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="signupEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="signupPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="signupConfirmPassword">
          <Form.Label>Conferma password</Form.Label>
          <Form.Control
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            autoComplete="new-password"
          />
        </Form.Group>

        <Button type="submit" variant="primary" className="w-100 mb-3" disabled={submitting || !isAuthAvailable}>
          {submitting ? 'Registrazione in corso...' : 'Registrati'}
        </Button>
      </Form>

      <Button variant="link" className="p-0" onClick={() => navigate('/login')}>
        Hai già un account? Accedi
      </Button>
    </Card>
  );
}
