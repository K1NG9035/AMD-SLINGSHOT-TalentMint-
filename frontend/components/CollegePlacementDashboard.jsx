import React, { useState, useEffect } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { BarChart3, Users, TrendingUp, Building2, Home, AlertCircle, Crown, Loader, LogOut, CheckCircle2 } from 'lucide-react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import axiosInstance from '../api/axios';
import useAuthStore from '../store/useAuthStore';

const CollegePlacementDashboard = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [toast, setToast] = useState({ message: '', type: '' });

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

  // Icon maps for KPI data
  const iconMap = {
    'Total Students': Users,
    'Avg Token Score': TrendingUp,
    'Companies Active': Building2,
  };

  const colorMap = {
    'Total Students': 'bg-blue-100',
    'Avg Token Score': 'bg-green-100',
    'Companies Active': 'bg-purple-100',
  };

  // Show toast notification
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type: '' }), 4000);
  };

  // Handle Razorpay premium upgrade payment
  const handlePremiumUpgrade = async () => {
    setIsProcessingPayment(true);

    try {
      // Step 1: Create order on backend
      const orderResponse = await axiosInstance.post('/api/payments/create-order', {
        amount: 500000, // Amount in paise (₹5000)
        collegeName: dashboardData?.collegeName || 'TalentMint College',
        collegeEmail: dashboardData?.collegeEmail || 'college@talentmint.com',
      });

      // Destructure order ID from response
      const { orderId } = orderResponse.data;

      if (!orderId) {
        throw new Error('Order ID not received from backend');
      }

      // Step 2: Prepare Razorpay options
      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: 500000, // Explicitly set amount in paise (₹5000)
        currency: 'INR',
        order_id: orderId,
        name: dashboardData?.collegeName || 'TalentMint',
        description: 'Placement Season Premium Upgrade',
        image: '/talentmint-logo.png',
        handler: async (response) => {
          try {
            // Step 3: Verify payment on backend
            const verifyResponse = await axiosInstance.post('/api/payments/verify-payment', {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            if (verifyResponse.data.success) {
              // Payment verified successfully
              setIsPremium(true);
              showToast('Premium Unlocked!', 'success');
              // Optionally refetch dashboard data to reflect premium status
              const dashResponse = await axiosInstance.get('/college/dashboard');
              setDashboardData(dashResponse.data);
              setIsProcessingPayment(false);
            } else {
              showToast('Payment verification failed. Please contact support.', 'error');
              setIsProcessingPayment(false);
            }
          } catch (verifyErr) {
            console.error('Payment verification failed:', verifyErr);
            showToast('Payment verification failed. Please contact support.', 'error');
            setIsProcessingPayment(false);
          }
        },
        prefill: {
          name: dashboardData?.collegeName || '',
          email: dashboardData?.collegeEmail || '',
        },
        theme: {
          color: '#ea580c', // Orange color matching TalentMint theme
        },
      };

      // Step 4: Initialize and open Razorpay checkout
      const rzp = new window.Razorpay(options);
      
      // Handle payment failure
      rzp.on('payment.failed', function (response) {
        console.error('Payment failed:', response.error);
        showToast(`Payment failed: ${response.error.description}`, 'error');
        setIsProcessingPayment(false);
      });

      rzp.open();
    } catch (err) {
      console.error('Payment error:', err);
      const message = err.response?.data?.message || err.message || 'Failed to initiate payment. Please try again.';
      showToast(message, 'error');
      setIsProcessingPayment(false);
    }
  };

  // Fetch dashboard data on component mount
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await axiosInstance.get('/college/dashboard');
        setDashboardData(response.data);
      } catch (err) {
        // Fallback: Use mock data if backend is not available
        console.warn('Backend not available, using mock college dashboard data');
        const mockData = {
          collegeName: 'XYZ Engineering College',
          collegeEmail: 'placements@xyzengineering.edu',
          kpis: [
            { name: 'Total Students', value: 450, icon: 'Users' },
            { name: 'Avg Token Score', value: '745', icon: 'TrendingUp' },
            { name: 'Companies Active', value: 32, icon: 'Building2' },
          ],
          topPerformers: [
            { rank: 1, anonymizedId: 'STU001', branch: 'CSE', year: 4, gpa: 3.9, tokenScore: 950 },
            { rank: 2, anonymizedId: 'STU002', branch: 'ECE', year: 4, gpa: 3.8, tokenScore: 920 },
            { rank: 3, anonymizedId: 'STU003', branch: 'CSE', year: 3, gpa: 3.85, tokenScore: 895 },
            { rank: 4, anonymizedId: 'STU004', branch: 'MECH', year: 4, gpa: 3.7, tokenScore: 870 },
            { rank: 5, anonymizedId: 'STU005', branch: 'CSE', year: 3, gpa: 3.75, tokenScore: 850 },
          ],
          scoreDistribution: [
            { range: '900-1000', count: 15, fill: '#ef4444' },
            { range: '800-899', count: 45, fill: '#f97316' },
            { range: '700-799', count: 120, fill: '#eab308' },
            { range: '600-699', count: 180, fill: '#84cc16' },
            { range: '<600', count: 90, fill: '#22c55e' },
          ],
        };
        setDashboardData(mockData);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // Generate initials from anonymizedId or name
  const getInitials = (anonymizedId, name = '') => {
    if (anonymizedId && anonymizedId.length >= 2) {
      return anonymizedId.substring(anonymizedId.length - 2).toUpperCase();
    }
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  // Generate consistent color based on index
  const bgColors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
  ];

  const getBgColor = (index) => bgColors[index % bgColors.length];

  // Loading spinner
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-orange-50">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-300 border-t-orange-600"></div>
          <p className="text-gray-600 font-medium">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex h-screen items-center justify-center bg-orange-50">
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

  // Map KPI data from API response
  const kpiData = (dashboardData.kpis || []).map((kpi) => ({
    label: kpi.label,
    value: kpi.value,
    icon: iconMap[kpi.label] || Users,
    color: colorMap[kpi.label] || 'bg-blue-100',
  }));

  // Map top performers from API response
  const topPerformers = (dashboardData.topPerformers || []).map((performer, index) => ({
    rank: index + 1,
    anonymizedId: performer.anonymizedId,
    branch: performer.branch,
    year: performer.year,
    score: performer.totalScore,
    bgColor: getBgColor(index),
    initials: getInitials(performer.anonymizedId, performer.name),
  }));

  // Token Score Distribution Data from API
  const scoreDistribution = dashboardData.scoreDistribution || [
    { name: '80-100', value: 0, fill: '#ff7a00' },
    { name: '60-79', value: 0, fill: '#ff9633' },
    { name: '40-59', value: 0, fill: '#fbbf24' },
    { name: '<40', value: 0, fill: '#fed7aa' },
  ];

  // Navigation items with routes
  const navItems = [
    { label: 'Dashboard', icon: Home, path: '/college' },
    { label: 'Students', icon: Users, path: '/college/students' },
    { label: 'Shortlists', icon: BarChart3, path: '/college/shortlists' },
    { label: 'Companies', icon: Building2, path: '/college/companies' },
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-orange-50">
      {/* Sidebar */}
      <aside className="w-64 flex flex-col flex-shrink-0 bg-orange-800 text-white h-full">
        <div className="p-6">
          <h1 className="text-2xl font-bold">TalentMint</h1>
          <p className="mt-1 text-sm text-orange-100">College Placement</p>
        </div>

        {/* Navigation */}
        <nav className="mt-8 space-y-2 px-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.label}
                to={item.path}
                className={({ isActive }) =>
                  `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-orange-700 text-white'
                      : 'text-orange-100 hover:bg-orange-700 hover:text-white'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Footer Tag - Fixed at bottom */}
        <div className="mt-auto p-4 flex flex-col gap-3">
          <div className="flex items-center justify-center rounded-lg bg-orange-700 px-4 py-3">
            <p className="text-center text-xs font-semibold text-orange-100">
              Logged in as<br />
              <span className="text-white">Placement Cell</span>
            </p>
          </div>
          <button
            onClick={handleSignInAnother}
            className="rounded-lg bg-orange-700 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-600 transition-all"
          >
            Sign in Another
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-all"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 h-full overflow-y-auto p-8">
          {/* Premium Upgrade Banner */}
          {!isPremium ? (
            <div className="mb-8 rounded-lg bg-gradient-to-r from-orange-800 to-orange-600 p-6 text-white shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-bold">Unlock Placement Season Premium to list your students</h2>
                </div>
                <button
                  onClick={handlePremiumUpgrade}
                  disabled={isProcessingPayment}
                  className="rounded-lg bg-white px-6 py-2 font-bold text-orange-700 hover:bg-orange-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessingPayment ? 'Loading...' : 'Upgrade Now - ₹5000'}
                </button>
              </div>
            </div>
          ) : (
            <div className="mb-8 rounded-lg bg-green-50 border-l-4 border-green-500 p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
                <p className="font-semibold text-green-700">Premium Active - All features unlocked</p>
              </div>
            </div>
          )}
          {/* Top Row - KPI Cards */}
          <div className="grid grid-cols-3 gap-6 mb-8">
            {kpiData.map((kpi, index) => {
              const Icon = kpi.icon;
              return (
                <div key={index} className="rounded-lg bg-white p-6 shadow-sm">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-600">{kpi.label}</p>
                      <p className="mt-2 text-3xl font-bold text-gray-900">{kpi.value}</p>
                    </div>
                    <div className={`rounded-lg ${kpi.color} p-3`}>
                      <Icon className="h-6 w-6 text-gray-700" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Middle Row - Top Performers & Score Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Top Performers */}
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-bold text-gray-900">Top Performers</h2>
              <div className="space-y-4">
                {topPerformers.map((performer) => (
                  <div key={performer.rank} className="flex items-center justify-between rounded-lg border border-gray-200 p-4">
                    <div className="flex items-center gap-4">
                      {/* Rank Badge */}
                      <div className="text-sm font-bold text-orange-600">#{performer.rank}</div>

                      {/* Initials Circle */}
                      <div className={`flex h-10 w-10 items-center justify-center rounded-full ${performer.bgColor} text-white font-bold text-sm`}>
                        {performer.initials}
                      </div>

                      {/* Student Info */}
                      <div>
                        <p className="font-semibold text-gray-900">{performer.anonymizedId}</p>
                        <p className="text-sm text-gray-600">{performer.branch} • Year {performer.year || '-'}</p>
                      </div>
                    </div>

                    {/* Score */}
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">{performer.score}</p>
                      <p className="text-xs text-gray-500">Token Score</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Token Score Distribution */}
            <div className="rounded-lg bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-bold text-gray-900">Token Score Distribution</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={scoreDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {scoreDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => `${value} students`}
                    contentStyle={{
                      backgroundColor: '#fff',
                      border: '1px solid #ddd',
                      borderRadius: '8px',
                    }}
                  />
                  <Legend
                    layout="vertical"
                    align="right"
                    verticalAlign="middle"
                    wrapperStyle={{
                      paddingLeft: '20px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Bottom Row - Action Buttons */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <button className="rounded-lg bg-orange-600 px-6 py-4 font-semibold text-white shadow-md transition-all duration-200 hover:bg-orange-700 active:scale-95">
              Generate Shortlist
            </button>
            <button className="rounded-lg border-2 border-gray-300 bg-white px-6 py-4 font-semibold text-gray-900 shadow-md transition-all duration-200 hover:bg-gray-50 active:scale-95">
              AI Gap Analysis
            </button>
            <button
              onClick={handlePremiumUpgrade}
              disabled={isProcessingPayment || isPremium}
              className={`rounded-lg px-6 py-4 font-semibold shadow-md transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 ${
                isPremium
                  ? 'bg-green-100 text-green-700 border-2 border-green-300 cursor-default'
                  : isProcessingPayment
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-gradient-to-r from-yellow-400 to-yellow-500 text-white hover:from-yellow-500 hover:to-yellow-600'
              }`}
            >
              {isProcessingPayment && <Loader className="h-5 w-5 animate-spin" />}
              {isPremium ? (
                <>
                  <Crown className="h-5 w-5" />
                  Premium Active
                </>
              ) : isProcessingPayment ? (
                <>Loading...</>
              ) : (
                <>
                  <Crown className="h-5 w-5" />
                  Upgrade to Premium - ₹5000
                </>
              )}
            </button>
          </div>

          {/* Toast Notification */}
          {toast.message && (
            <div
              className={`fixed bottom-6 right-6 rounded-lg px-6 py-4 shadow-lg animate-pulse ${
                toast.type === 'success'
                  ? 'bg-green-100 text-green-800 border border-green-300'
                  : 'bg-red-100 text-red-800 border border-red-300'
              }`}
            >
              <p className="font-medium">{toast.message}</p>
            </div>
          )}
      </main>
    </div>
  );
};

export default CollegePlacementDashboard;
