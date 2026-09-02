import React, { useState } from 'react';
import { Form, Button, Alert, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext.jsx';

/**
 * Pagina di login (email/password). Il login e' opzionale: senza account
 * l'app resta pienamente utilizzabile in localStorage.
 */
export default function LoginPage() {
  const navigate = useNavigate();
  const { signIn, authError, isAuthAvailable } = useAuthContext();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    const { error } = await signIn(email, password);
    setSubmitting(false);
    if (!error) navigate('/dashboard');
  };

  return (
    <Card className="p-4 shadow-sm">
      <h1 className="h4 mb-3">Accedi</h1>

      {!isAuthAvailable && (
        <Alert variant="warning">
          Il servizio di login non è al momento disponibile. Puoi comunque usare l’app senza account: i tuoi progressi resteranno salvati su questo dispositivo.
        </Alert>
      )}

      {authError && <Alert variant="danger">{authError}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="loginEmail">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="loginPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
          />
        </Form.Group>

        <Button type="submit" variant="primary" className="w-100 mb-3" disabled={submitting || !isAuthAvailable}>
          {submitting ? 'Accesso in corso...' : 'Accedi'}
        </Button>
      </Form>

      <div className="d-flex justify-content-between">
        <Button variant="link" className="p-0" onClick={() => navigate('/signup')}>
          Non hai un account? Registrati
        </Button>
        <Button variant="link" className="p-0" onClick={() => navigate('/reset-password')}>
          Password dimenticata?
        </Button>
      </div>
    </Card>
  );
}
