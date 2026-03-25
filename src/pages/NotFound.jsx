import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

export const NotFound = () => {
  return (
    <div className="flex-grow flex flex-col items-center justify-center p-8 text-center bg-gray-50">
      <div className="max-w-md w-full bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
        <h1 className="text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-6 drop-shadow-sm">
          404
        </h1>
        <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">Page Not Found</h2>
        <p className="text-lg text-gray-500 mb-10 leading-relaxed">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link to="/">
          <Button size="lg" className="rounded-full shadow-md hover:shadow-lg w-full font-semibold h-12">
            Return to Home
          </Button>
        </Link>
      </div>
    </div>
  );
};
