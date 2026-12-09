import { Route, Routes } from 'react-router-dom';
import AuthenticatedRoute from './components/AuthenticatedRoute.jsx';
import UnauthenticatedRoute from './components/UnauthenticatedRoute.jsx';
import NotFound from './containers/NotFound.jsx';
import Home from './containers/Home.jsx';
import SignUp from './containers/SignUp.jsx';
import Login from './containers/Login.jsx';
import NewNote from './containers/NewNote.jsx';
import Notes from './containers/Notes.jsx';
import Settings from './containers/Settings.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/signup"
        element={
          <UnauthenticatedRoute>
            <SignUp />
          </UnauthenticatedRoute>
        }
      />
      <Route
        path="/login"
        element={
          <UnauthenticatedRoute>
            <Login />
          </UnauthenticatedRoute>
        }
      />
      <Route
        path="/notes/new"
        element={
          <AuthenticatedRoute>
            <NewNote />
          </AuthenticatedRoute>
        }
      />
      <Route
        path="/notes/:id"
        element={
          <AuthenticatedRoute>
            <Notes />
          </AuthenticatedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <AuthenticatedRoute>
            <Settings />
          </AuthenticatedRoute>
        }
      />
      {/* Finally, catch all unmatched routes */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
