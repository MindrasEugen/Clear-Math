import React, { useState } from 'react';
import { Form, Button, Alert, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useAuthContext } from '../context/AuthContext.jsx';

// Stesse regole del server (server/src/lib/auth.js): qui servono solo a guidare chi compila,
// il controllo vero lo fa il server.
const MIN_AGE = 6;
const MAX_AGE = 120;
const PARENTAL_CONSENT_AGE = 14;
const TEACHER_MIN_AGE = 18;
const PASSWORD_MIN_LENGTH = 8;

/**
 * Pagina di registrazione: nome, email, password, ruolo (studente o insegnante) ed età (ADR 0008).
 * Sotto i 14 anni serve la conferma di un genitore. Dopo la registrazione l'utente è già collegato.
 */
export default function SignupPage() {
  const navigate = useNavigate();
  const { signUp, authError, isAuthAvailable } = useAuthContext();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('student');
  const [age, setAge] = useState('');
  const [parentalConsent, setParentalConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  const ageNumber = Number(age);
  const ageIsValid = Number.isInteger(ageNumber) && ageNumber >= MIN_AGE && ageNumber <= MAX_AGE;
  const needsParentalConsent = ageIsValid && ageNumber < PARENTAL_CONSENT_AGE;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError(null);
    if (password !== confirmPassword) {
      setFormError('Le due password non coincidono.');
      return;
    }
    if (!ageIsValid) {
      setFormError(`Inserisci un'età tra ${MIN_AGE} e ${MAX_AGE} anni.`);
      return;
    }
    if (role === 'teacher' && ageNumber < TEACHER_MIN_AGE) {
      setFormError('Per un account insegnante serve avere almeno 18 anni.');
      return;
    }
    if (needsParentalConsent && !parentalConsent) {
      setFormError('Sotto i 14 anni serve la conferma di un genitore o di chi ne fa le veci.');
      return;
    }
    setSubmitting(true);
    const { error } = await signUp({
      name: name.trim(),
      email,
      password,
      role,
      age: ageNumber,
      parentalConsent: needsParentalConsent ? parentalConsent : false
    });
    setSubmitting(false);
    if (!error) navigate('/dashboard');
  };

  return (
    <Card className="p-4 shadow-sm">
      <h1 className="h4 mb-3">Crea un account</h1>

      {!isAuthAvailable && (
        <Alert variant="warning">
          Il servizio di registrazione non è raggiungibile al momento. Puoi comunque usare l’app senza account.
        </Alert>
      )}

      {formError && <Alert variant="danger">{formError}</Alert>}
      {authError && <Alert variant="danger">{authError}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="signupName">
          <Form.Label>Nome</Form.Label>
          <Form.Control
            type="text"
            required
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="given-name"
          />
        </Form.Group>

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

        <fieldset className="mb-3">
          <legend className="form-label fs-6 mb-1">Chi sei?</legend>
          <Form.Check
            type="radio"
            id="signupRoleStudent"
            name="role"
            label="Studente"
            checked={role === 'student'}
            onChange={() => setRole('student')}
          />
          <Form.Check
            type="radio"
            id="signupRoleTeacher"
            name="role"
            label="Insegnante"
            checked={role === 'teacher'}
            onChange={() => setRole('teacher')}
          />
        </fieldset>

        <Form.Group className="mb-3" controlId="signupAge">
          <Form.Label>Età</Form.Label>
          <Form.Control
            type="number"
            required
            min={MIN_AGE}
            max={MAX_AGE}
            step={1}
            inputMode="numeric"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </Form.Group>

        {needsParentalConsent && (
          <Alert variant="info" className="mb-3">
            <p className="mb-2">
              <strong>Hai meno di 14 anni: serve la conferma di un genitore.</strong> Chiedi a un genitore
              o a chi ne fa le veci di leggere questa pagina e di spuntare la casella qui sotto.
            </p>
            <Form.Check
              type="checkbox"
              id="signupParentalConsent"
              label="Sono il genitore o il tutore e acconsento alla creazione di questo account."
              checked={parentalConsent}
              onChange={(e) => setParentalConsent(e.target.checked)}
            />
          </Alert>
        )}

        <Form.Group className="mb-3" controlId="signupPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            required
            minLength={PASSWORD_MIN_LENGTH}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="new-password"
          />
          <Form.Text>Almeno {PASSWORD_MIN_LENGTH} caratteri.</Form.Text>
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
