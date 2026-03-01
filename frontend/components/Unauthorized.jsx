import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="text-center">
        <AlertCircle className="mx-auto mb-6 h-16 w-16 text-red-600" />
        <h1 className="mb-2 text-4xl font-bold text-gray-900">Access Denied</h1>
        <p className="mb-8 text-lg text-gray-600">
          You don't have permission to access this page.
        </p>
        <button
          onClick={() => navigate('/login')}
          className="inline-block rounded-lg bg-orange-600 px-6 py-3 font-semibold text-white transition-all hover:bg-orange-700"
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

export default Unauthorized;
