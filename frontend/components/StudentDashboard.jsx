import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Award, AlertCircle, LogOut, MessageSquare, X } from 'lucide-react';
import axiosInstance from '../api/axios';
import useAuthStore from '../store/useAuthStore';

const StudentDashboard = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAiChat, setShowAiChat] = useState(false);
  const [leetCodeUsername, setLeetCodeUsername] = useState('');

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  // Handle sign in another account
  const handleSignInAnother = () => {
    logout();
    navigate('/login', { replace: true });
  };

  // Calculate days until decay
  const calculateDaysUntilDecay = (lastActivityDate) => {
    if (!lastActivityDate) return 0;
    const lastActivity = new Date(lastActivityDate);
    const decayDate = new Date(lastActivity.getTime() + 90 * 24 * 60 * 60 * 1000); // 90 days
    const today = new Date();
    const daysLeft = Math.max(0, Math.ceil((decayDate - today) / (1000 * 60 * 60 * 24)));
    return daysLeft;
  };

  // Fetch student data on component mount
  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await axiosInstance.get('/student/me');
        setDashboardData(response.data);
      } catch (err) {
        // Fallback: Use mock data if backend is not available
        console.warn('Backend not available, using mock student data');
        const mockData = {
          user: {
            name: 'John Doe',
            email: 'john@example.com',
          },
          tokenData: {
            totalScore: 850,
            tier: 'Gold Tier',
            lastActivityDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
            componentScores: {
              academics: { score: 85, maxScore: 100 },
              projects: { score: 90, maxScore: 100 },
              certifications: { score: 70, maxScore: 100 },
              dsa: { score: 75, maxScore: 100 },
              skills: { score: 80, maxScore: 100 },
              extraCurricular: { score: 60, maxScore: 100 },
            },
          },
        };
        setDashboardData(mockData);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentData();
  }, []);

  // Loading spinner component
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-orange-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-orange-600"></div>
          <p className="text-gray-600 font-medium">Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-orange-50 px-4">
        <div className="flex max-w-md flex-col items-center gap-4 rounded-lg bg-white p-8 text-center shadow-lg">
          <AlertCircle className="h-12 w-12 text-red-600" />
          <h2 className="text-xl font-bold text-gray-900">Unable to Load Dashboard</h2>
          <p className="text-gray-600">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="rounded-lg bg-orange-600 px-6 py-2 font-semibold text-white hover:bg-orange-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Ensure data exists
  if (!dashboardData) {
    return null;
  }

  const userName = dashboardData.user?.name || 'Student';
  const tokenScore = dashboardData.tokenData?.totalScore || 0;
  const tier = dashboardData.tokenData?.tier || 'Bronze Tier';
  const daysUntilDecay = calculateDaysUntilDecay(dashboardData.tokenData?.lastActivityDate);

  // Map component scores with colors
  const colorMap = {
    academics: 'bg-orange-500',
    projects: 'bg-blue-500',
    certifications: 'bg-green-500',
    dsa: 'bg-indigo-500',
    skills: 'bg-cyan-500',
    extraCurricular: 'bg-purple-500',
  };

  const scoreBreakdown = Object.entries(dashboardData.tokenData?.componentScores || {}).map(
    ([key, value]) => {
      const maxScore = value.maxScore || 100;
      const percentage = (value.score / maxScore) * 100;
      const displayName = key
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, (str) => str.toUpperCase())
        .trim();

      return {
        name: displayName,
        score: Math.round(value.score * 10) / 10,
        max: maxScore,
        color: colorMap[key] || 'bg-gray-500',
        percentage: Math.min(percentage, 100),
      };
    }
  );

  const quickAddButtons = [
    { icon: '📁', label: '+ Project' },
    { icon: '🏆', label: '+ Cert' },
    { icon: '⚙️', label: '+ Skill' },
    { icon: '🎯', label: '+ Activity' },
  ];

  return (
    <div className="min-h-screen bg-orange-50 p-6">
      {/* Hero Banner */}
      <div className="mb-8 rounded-lg bg-gradient-to-r from-orange-500 to-orange-400 p-8 text-white shadow-md">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Good morning, {userName}!</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-white bg-opacity-20 px-6 py-4 text-center backdrop-blur-sm">
              <p className="text-sm font-semibold text-white text-opacity-90">Days Until Decay</p>
              <p className="text-3xl font-bold text-white">{daysUntilDecay}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleSignInAnother}
                className="rounded-lg bg-white bg-opacity-20 px-4 py-2 font-semibold text-white hover:bg-opacity-30 transition-all"
              >
                Sign in Another
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 font-semibold text-white hover:bg-red-700 transition-all"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Column - Score Breakdown (2 cols) */}
        <div className="lg:col-span-2">
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-gray-900">Score Breakdown</h2>
            <div className="space-y-6">
              {scoreBreakdown.map((item, index) => (
                <div key={index} className="space-y-2">
                  {/* Name and Score Row */}
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">{item.name}</span>
                    <span className="text-lg font-bold text-gray-900">
                      {item.score}
                      <span className="text-sm font-normal text-gray-500">/{item.max}</span>
                    </span>
                  </div>
                  {/* Progress Bar */}
                  <div className="h-2 w-full rounded-full bg-gray-200">
                    <div
                      className={`h-full rounded-full ${item.color} transition-all duration-300`}
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Token Score & Quick Add */}
        <div className="space-y-6">
          {/* Token Score Card */}
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <div className="mb-4 flex flex-col items-center">
              {/* Circular Token Score */}
              <div className="flex h-32 w-32 items-center justify-center rounded-full bg-gradient-to-r from-orange-500 to-orange-400">
                <div className="text-center">
                  <p className="text-4xl font-bold text-white">{tokenScore}</p>
                  <p className="text-xs text-white text-opacity-90">Token Score</p>
                </div>
              </div>
              {/* Tier Badge */}
              <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-orange-100 px-4 py-2">
                <Award className="h-4 w-4 text-orange-600" />
                <span className="text-sm font-semibold text-orange-700">{tier}</span>
              </div>
            </div>
          </div>

          {/* LeetCode Sync Card */}
          <div className="rounded-lg border border-gray-300 bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-sm font-semibold text-gray-900">LeetCode Sync</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="LeetCode Username"
                value={leetCodeUsername}
                onChange={(e) => setLeetCodeUsername(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              />
              <button className="w-full rounded-lg bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-all">
                Sync
              </button>
            </div>
          </div>

          {/* Quick Add Grid */}
          <div className="rounded-lg bg-white p-6 shadow-sm">
            <h3 className="mb-4 text-sm font-semibold text-gray-900">Quick Add</h3>
            <div className="grid grid-cols-2 gap-3">
              {quickAddButtons.map((btn, index) => (
                <button
                  key={index}
                  className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-4 transition-all duration-200 hover:border-orange-500 hover:bg-orange-50 active:bg-orange-100"
                >
                  <span className="mb-2 text-2xl">{btn.icon}</span>
                  <span className="text-xs font-medium text-gray-700">{btn.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Advisor Floating Action Button */}
      <button
        onClick={() => setShowAiChat(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-gradient-to-r from-orange-500 to-orange-400 shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center text-white hover:scale-110"
      >
        <MessageSquare className="h-6 w-6" />
      </button>

      {/* AI Chat Modal / Slide-over */}
      {showAiChat && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-end">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setShowAiChat(false)}
          />

          {/* Modal Panel */}
          <div className="relative w-full sm:w-96 max-h-screen bg-white shadow-xl rounded-t-lg sm:rounded-lg flex flex-col">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
              <h2 className="text-lg font-bold text-gray-900">AI Placement Advisor</h2>
              <button
                onClick={() => setShowAiChat(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Message Area */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {/* Empty state - ready for messages */}
              <div className="flex h-full items-center justify-center text-center">
                <div className="text-gray-500">
                  <MessageSquare className="h-12 w-12 mx-auto mb-3 text-gray-300" />
                  <p className="text-sm">Start chatting with your AI Placement Advisor</p>
                </div>
              </div>
            </div>

            {/* Chat Input */}
            <div className="border-t border-gray-200 px-6 py-4">
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Ask something..."
                  className="flex-1 rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
                />
                <button className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 transition-all">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;
