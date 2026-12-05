import { Navigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

// Frontend-only demo navigation guard (not a real security boundary).
export default function DemoProtectedRoute({ children }) {
  const { isDemoSignedIn } = useApp();
  const location = useLocation();

  if (!isDemoSignedIn) {
    return <Navigate to="/login" state={{ from: location.pathname, demoNotice: true }} replace />;
  }

  return children;
}
