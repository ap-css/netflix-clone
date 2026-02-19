import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  // Check localStorage as fallback in case state hasn't updated yet
  const storedUser = localStorage.getItem('netflix_user');
  const isAuthenticated = user || storedUser;

  return isAuthenticated ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
