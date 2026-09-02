import React from 'react';
import { Container } from 'react-bootstrap';
import Header from './Header';
import { HEADER_HEIGHT, COLORS } from '../data/constants';

/**
 * Layout leggero per le pagine di autenticazione (login, signup, reset password).
 * A differenza di Layout.jsx non mostra la Sidebar, che e' legata a un grado/
 * argomento selezionato e non ha senso su queste pagine.
 */
export default function AuthLayout({ children }) {
  return (
    <div
      className="min-vh-100"
      style={{
        backgroundColor: COLORS.BACKGROUND,
        paddingTop: HEADER_HEIGHT
      }}
    >
      <Header />
      <main className="d-flex justify-content-center py-5 px-3">
        <Container style={{ maxWidth: '420px' }}>
          {children}
        </Container>
      </main>
    </div>
  );
}
