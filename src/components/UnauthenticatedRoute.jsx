import { Navigate, useSearchParams } from 'react-router-dom';
import { useAppContext } from '../libs/contextLib.js';
import { safeRedirect } from '../libs/redirect.js';

/** Shows its children to visitors; signed-in users are sent on (to `?redirect=` when it is a path in this app). */
export default function UnauthenticatedRoute({ children }) {
  const { isAuthenticated } = useAppContext();
  const [params] = useSearchParams();

  if (isAuthenticated) {
    return <Navigate replace to={safeRedirect(params.get('redirect'))} />;
  }
  return children;
}
