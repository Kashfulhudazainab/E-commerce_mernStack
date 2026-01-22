import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { user, isAdmin, loading } = useAuth();

  if (loading) return null;

  // 1. Not logged in? Go to login
  if (!user) return <Navigate to="/login" />;

  // 2. Logged in but not the admin? Go to home
  if (adminOnly && !isAdmin) return <Navigate to="/" />;

  return children;
};

export default ProtectedRoute;