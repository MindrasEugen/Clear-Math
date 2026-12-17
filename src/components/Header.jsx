import React from 'react';
import { Nav, Button, Container } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { useAuthContext } from '../context/AuthContext.jsx';
import { getGradeInfo } from '../data/curriculum/index.js';
import { COLORS, HEADER_HEIGHT, FONTS } from '../data/constants';
import { downloadWorksheetPdf } from '../services/pdfService.js';

/**
 * Componente Header (TopAppBar)
 * Contiene logo, navigazione e bottone PDF
 */
export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    hasExercises,
    clearExercises,
    selectedTopics,
    selectedGrade,
    exercises,
    studentData,
    studentAnswers,
    syncStatus
  } = useAppContext();
  const { user, authLoading, signOut } = useAuthContext();

  // Vista corrente derivata dal path effettivo, cosi l'evidenziazione del tab
  // resta corretta indipendentemente dallo stato del context
  const currentView = location.pathname.startsWith('/workspace')
    ? 'workspace'
    : location.pathname.startsWith('/review')
      ? 'review'
      : 'dashboard';

  // Nav items
  const navItems = [
    { id: 'dashboard', path: '/dashboard', label: 'Dashboard' },
    { id: 'workspace', path: '/workspace', label: 'Area di Lavoro' },
    { id: 'review', path: '/review', label: 'Centro Ripasso' }
  ];

  // Handler per cambiamento vista
  const handleNavClick = (path) => {
    navigate(path);
  };

  // Handler per download PDF
  const handleDownloadPdf = () => {
    if (!hasExercises) return;
    downloadWorksheetPdf({
      studentData,
      gradeLabel: getGradeInfo(selectedGrade)?.info?.className || '',
      selectedTopicIds: Array.from(selectedTopics),
      exercises,
      studentAnswers
    });
  };

  // Handler per generare nuova scheda
  const handleNewWorksheet = () => {
    clearExercises();
    navigate('/dashboard');
  };

  // Handler per logout
  const handleSignOut = () => {
    signOut();
  };

  return (
    <header 
      className="shadow-sm position-fixed top-0 start-0 end-0 z-3"
      style={{
        height: HEADER_HEIGHT,
        backgroundColor: 'white',
        borderBottom: '2px solid #dee2e6'
      }}
    >
      <Container fluid className="h-100 d-flex align-items-center justify-content-between px-4">
        {/* Logo e Titolo */}
        <div 
          className="d-flex align-items-center gap-3"
          style={{ cursor: 'pointer' }}
          onClick={() => navigate('/dashboard')}
        >
          <div 
            className="d-flex align-items-center justify-content-center text-white"
            style={{
              width: '40px',
              height: '40px',
              backgroundColor: COLORS.PRIMARY,
              borderRadius: '8px'
            }}
          >
            <span className="material-symbols-outlined" style={{ fontSize: '26px' }}>
              calculate
            </span>
          </div>
          <h1 
            className="m-0"
            style={{
              fontFamily: FONTS.HEADLINE,
              fontSize: '28px',
              fontWeight: '700',
              color: COLORS.PRIMARY
            }}
          >
            ClearMath
          </h1>
        </div>

        {/* Navigazione */}
        <Nav className="d-none d-md-flex gap-3">
          {navItems.map((item) => (
            <Nav.Link
              key={item.id}
              className={`p-0 ${currentView === item.id ? 'fw-bold border-bottom border-primary pb-1' : 'text-secondary'}`}
              style={{
                fontFamily: FONTS.BODY,
                fontSize: '14px',
                cursor: 'pointer'
              }}
              onClick={() => handleNavClick(item.path)}
            >
              {item.label}
            </Nav.Link>
          ))}
        </Nav>

        {/* Bottone PDF / Nuova Scheda */}
        <div className="d-flex gap-2">
          {hasExercises ? (
            <>
              <Button
                variant="primary"
                className="d-flex align-items-center gap-2 fw-bold"
                onClick={handleDownloadPdf}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>download</span>
                <span>Scarica PDF</span>
              </Button>
              <Button
                variant="outline-secondary"
                className="d-flex align-items-center gap-1"
                onClick={handleNewWorksheet}
              >
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>add_circle</span>
                <span>Nuova</span>
              </Button>
            </>
          ) : (
            <Button
              variant="primary"
              className="d-flex align-items-center gap-2 fw-bold"
              disabled
            >
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>download</span>
              <span>Scarica PDF</span>
            </Button>
          )}

          {!authLoading && (
            user ? (
              <div className="d-none d-md-flex align-items-center gap-2 ms-2 ps-2 border-start">
                <span className="text-secondary" style={{ fontSize: '13px' }} title={user.email}>
                  {user.name} · {user.role === 'teacher' ? 'Insegnante' : 'Studente'}
                </span>
                {syncStatus === 'error' && (
                  <span
                    className="text-danger"
                    style={{ fontSize: '13px' }}
                    title="Il server non risponde: i progressi non vengono salvati. Si riprova da soli."
                  >
                    Progressi non salvati
                  </span>
                )}
                <Button variant="outline-secondary" size="sm" onClick={handleSignOut}>
                  Esci
                </Button>
              </div>
            ) : (
              <Button
                variant="outline-primary"
                className="ms-2"
                onClick={() => navigate('/login')}
              >
                Accedi
              </Button>
            )
          )}
        </div>
      </Container>
    </header>
  );
}
