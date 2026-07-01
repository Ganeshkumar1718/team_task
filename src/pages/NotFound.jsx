import { Link } from 'react-router-dom';
import { WarningCircle } from 'phosphor-react';

const NotFound = () => {
  return (
    <div className="min-h-[80vh] bg-dark-900 flex items-center justify-center px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="text-center z-10 max-w-lg">
        <div className="w-24 h-24 bg-dark-800 border border-dark-700 rounded-3xl flex items-center justify-center text-primary mx-auto mb-8 shadow-xl">
          <WarningCircle size={48} weight="fill" />
        </div>
        <h1 className="text-6xl font-bold text-white mb-4 tracking-tight">404</h1>
        <h2 className="text-2xl font-semibold text-gray-300 mb-6">Page Not Found</h2>
        <p className="text-gray-400 mb-10 leading-relaxed">
          Oops! The page you are looking for doesn't exist or has been moved. 
          Let's get you back on track.
        </p>
        <Link 
          to="/home" 
          className="inline-block bg-primary text-dark-900 px-8 py-3 rounded-xl font-bold hover:bg-yellow-400 transition-colors shadow-[0_0_20px_rgba(247,223,30,0.3)]"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
