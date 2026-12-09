import { Navigate, useLocation } from 'react-router-dom';
import { useAppContext } from '../libs/contextLib.js';

/** Shows its children to signed-in users; anyone else goes to the login page and comes back afterwards. */
export default function AuthenticatedRoute({ children }) {
  const { pathname, search } = useLocation();
  const { isAuthenticated } = useAppContext();

  if (!isAuthenticated) {
    return (
      <Navigate
        replace
        to={`/login?redirect=${encodeURIComponent(pathname + search)}`}
      />
    );
  }
  return children;
}
