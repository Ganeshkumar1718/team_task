import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const ProtectedRoute = ({ children }) => {
  const { isVerified, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-dark-700 border-t-primary rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!isVerified) {
    return <Navigate to="/register" replace />;
  }

  return children;
};

export default ProtectedRoute;
