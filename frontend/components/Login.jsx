import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import axiosInstance from '../api/axios';
import useAuthStore from '../store/useAuthStore';

const Login = () => {
  const navigate = useNavigate();
  const login = useAuthStore((state) => state.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      const response = await axiosInstance.post('/auth/login', {
        email,
        password,
      });

      const { token, user } = response.data;

      // Store in Zustand and localStorage
      login(token, user);

      // Extract user role from response
      const userRole = user.role;

      // Route based on user role
      if (userRole === 'STUDENT') {
        navigate('/student', { replace: true });
      } else if (userRole === 'COLLEGE') {
        navigate('/college', { replace: true });
      } else if (userRole === 'COMPANY') {
        navigate('/company', { replace: true });
      } else {
        navigate('/unauthorized', { replace: true });
      }
    } catch (err) {
      // Fallback: Use mock authentication if backend is not available
      console.warn('Backend not available, using mock authentication');
      
      // Mock credentials system for testing different roles
      const mockCredentials = {
        'student@talentmint.com': { role: 'STUDENT', name: 'Student User' },
        'college@talentmint.com': { role: 'COLLEGE', name: 'College Placement Cell' },
        'company@talentmint.com': { role: 'COMPANY', name: 'Company HR' },
      };

      // Check if email matches any mock credential
      const mockUserData = mockCredentials[email];
      
      if (mockUserData && password === 'password123') {
        const mockUser = {
          id: Date.now().toString(),
          email,
          name: mockUserData.name,
          role: mockUserData.role,
        };
        const mockToken = 'mock_token_' + Date.now();
        
        login(mockToken, mockUser);
        
        // Route based on role
        if (mockUserData.role === 'STUDENT') {
          navigate('/student', { replace: true });
        } else if (mockUserData.role === 'COLLEGE') {
          navigate('/college', { replace: true });
        } else if (mockUserData.role === 'COMPANY') {
          navigate('/company', { replace: true });
        }
      } else {
        setError('Invalid email or password. Use test credentials below.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-r from-orange-500 to-orange-400 px-4">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-xl">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">TalentMint</h1>
        <p className="mb-6 text-sm text-gray-600">Sign in to your account</p>

        {error && (
          <div className="mb-4 flex items-center gap-3 rounded-lg bg-red-50 p-3 text-red-700">
            <AlertCircle className="h-5 w-5 flex-shrink-0" />
            <span className="text-sm font-medium">{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 transition-colors focus:border-orange-500 focus:outline-none"
              placeholder="your@email.com"
              disabled={isLoading}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 pr-10 transition-colors focus:border-orange-500 focus:outline-none"
                placeholder="••••••••"
                disabled={isLoading}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-gray-500 hover:text-gray-700"
                disabled={isLoading}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-lg bg-orange-600 py-2 font-semibold text-white transition-all hover:bg-orange-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <a href="/register" className="font-semibold text-orange-600 hover:underline">
            Register here
          </a>
        </p>

        {/* Test Credentials Section */}
        <div className="mt-8 border-t pt-6">
          <p className="mb-4 text-xs font-semibold text-gray-700 uppercase">Test Credentials</p>
          <div className="space-y-3">
            {/* Student Credentials */}
            <div className="rounded-lg bg-blue-50 p-3">
              <p className="text-xs font-semibold text-blue-900">Student</p>
              <p className="text-xs text-blue-800">Email: <code className="font-mono">student@talentmint.com</code></p>
              <p className="text-xs text-blue-800">Password: <code className="font-mono">password123</code></p>
            </div>

            {/* College Credentials */}
            <div className="rounded-lg bg-orange-50 p-3">
              <p className="text-xs font-semibold text-orange-900">College</p>
              <p className="text-xs text-orange-800">Email: <code className="font-mono">college@talentmint.com</code></p>
              <p className="text-xs text-orange-800">Password: <code className="font-mono">password123</code></p>
            </div>

            {/* Company Credentials */}
            <div className="rounded-lg bg-green-50 p-3">
              <p className="text-xs font-semibold text-green-900">Company</p>
              <p className="text-xs text-green-800">Email: <code className="font-mono">company@talentmint.com</code></p>
              <p className="text-xs text-green-800">Password: <code className="font-mono">password123</code></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
