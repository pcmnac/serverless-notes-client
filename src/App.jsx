import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Nav, Navbar } from 'react-bootstrap';
import { getCurrentUser, signOut } from 'aws-amplify/auth';
import { AppContext } from './libs/contextLib.js';
import { onError } from './libs/errorLib.js';
import ErrorBoundary from './components/ErrorBoundary.jsx';
import AppRoutes from './Routes.jsx';
import './App.css';

export default function App() {
  const [isAuthenticating, setIsAuthenticating] = useState(true);
  const [isAuthenticated, userHasAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    async function onLoad() {
      try {
        await getCurrentUser();
        userHasAuthenticated(true);
      } catch (e) {
        // Not signed in is the normal case for a visitor; anything else is worth showing.
        if (e?.name !== 'UserUnAuthenticatedException') onError(e);
      }
      setIsAuthenticating(false);
    }
    onLoad();
  }, []);

  async function handleLogout() {
    await signOut();
    userHasAuthenticated(false);
    navigate('/login');
  }

  if (isAuthenticating) return null;

  return (
    <div className="App container">
      <Navbar collapseOnSelect bg="light" expand="lg" className="px-3">
        <Navbar.Brand as={Link} to="/">
          Scratch
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Nav>
            {isAuthenticated ? (
              <>
                <Nav.Link as={NavLink} to="/settings">
                  Settings
                </Nav.Link>
                <Nav.Link as="button" type="button" onClick={handleLogout}>
                  Log Out
                </Nav.Link>
              </>
            ) : (
              <>
                <Nav.Link as={NavLink} to="/signup">
                  Sign Up
                </Nav.Link>
                <Nav.Link as={NavLink} to="/login">
                  Log In
                </Nav.Link>
              </>
            )}
          </Nav>
        </Navbar.Collapse>
      </Navbar>
      <ErrorBoundary>
        <AppContext.Provider value={{ isAuthenticated, userHasAuthenticated }}>
          <AppRoutes />
        </AppContext.Provider>
      </ErrorBoundary>
    </div>
  );
}
