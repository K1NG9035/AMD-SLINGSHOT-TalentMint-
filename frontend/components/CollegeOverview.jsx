import React, { useState, useEffect } from 'react';
import { Users, TrendingUp, Building2, AlertCircle, Crown, Loader, CheckCircle2, X, Sparkles } from 'lucide-react';
import { PieChart, Pie, Cell, Legend, Tooltip, ResponsiveContainer } from 'recharts';
import axiosInstance from '../api/axios';

const CollegeOverview = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isPremium, setIsPremium] = useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [toast, setToast] = useState({ message: '', type: '' });
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiInsights, setAiInsights] = useState(null);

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

  // Handle AI Gap Analysis
  const handleGenerateInsights = async () => {
    setIsAiLoading(true);

    try {
      const response = await axiosInstance.post('/api/college/ai-insights', {
        collegeId: dashboardData?.collegeId || 1,
        collegeName: dashboardData?.collegeName || 'XYZ Engineering College',
      });

      setAiInsights(response.data);
      showToast('Insights Generated', 'success');
    } catch (err) {
      console.error('AI Insights error:', err);
      const message = err.response?.data?.message || err.message || 'Failed to generate insights. Please try again.';
      showToast(message, 'error');
    } finally {
      setIsAiLoading(false);
    }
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
      <div className="flex h-full items-center justify-center">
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
      <div className="flex h-full items-center justify-center">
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

  // Token Score Distribution Data
  const distributionData = [
    { name: '80-100', value: 31, color: '#ea580c' }, // orange-600
    { name: '60-79', value: 89, color: '#f97316' },  // orange-500
    { name: '40-59', value: 98, color: '#fdba74' },  // orange-300
    { name: '<40', value: 30, color: '#ffedd5' }     // orange-100
  ];

  return (
    <div className="p-8">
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
        <div className="h-[350px] w-full mt-4 rounded-lg bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-lg font-bold text-gray-900">Token Score Distribution</h2>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={distributionData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {distributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row - Action Buttons */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <button className="rounded-lg bg-orange-600 px-6 py-4 font-semibold text-white shadow-md transition-all duration-200 hover:bg-orange-700 active:scale-95">
          Generate Shortlist
        </button>
        <button
          onClick={handleGenerateInsights}
          disabled={isAiLoading}
          className={`rounded-lg border-2 border-gray-300 px-6 py-4 font-semibold shadow-md transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 ${
            isAiLoading
              ? 'bg-gray-100 text-gray-600 cursor-not-allowed'
              : 'bg-white text-gray-900 hover:bg-gray-50'
          }`}
        >
          {isAiLoading ? (
            <>
              <Loader className="h-5 w-5 animate-spin" />
              Analyzing Batch...
            </>
          ) : (
            <>
              <Sparkles className="h-5 w-5" />
              AI Gap Analysis
            </>
          )}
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

      {/* AI Insights Modal */}
      {aiInsights && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="mx-4 max-h-[80vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white shadow-xl">
            {/* Modal Header */}
            <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-gradient-to-r from-orange-50 to-orange-100 px-6 py-4">
              <div className="flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-orange-600" />
                <h2 className="text-xl font-bold text-orange-900">AI Gap Analysis Insights</h2>
              </div>
              <button
                onClick={() => setAiInsights(null)}
                className="rounded-lg p-1 hover:bg-orange-200 transition-colors"
              >
                <X className="h-6 w-6 text-gray-600" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="space-y-6 p-6">
              {/* Main Insights */}
              <div className="space-y-4">
                <div className="rounded-lg bg-blue-50 border-l-4 border-blue-500 p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Key Findings</h3>
                  <p className="text-blue-800 leading-relaxed">
                    {aiInsights.keyInsights || aiInsights.insights || 'Your students are excelling in technical skills but could benefit from certifications in emerging technologies.'}
                  </p>
                </div>
              </div>

              {/* Recommendations */}
              {aiInsights.recommendations && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Recommendations</h3>
                  <ul className="space-y-2">
                    {Array.isArray(aiInsights.recommendations) ? (
                      aiInsights.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-3 text-gray-700">
                          <span className="mt-1 inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-600 font-semibold text-sm">
                            {index + 1}
                          </span>
                          <span>{rec}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-gray-700">{aiInsights.recommendations}</li>
                    )}
                  </ul>
                </div>
              )}

              {/* Gap Areas */}
              {aiInsights.gapAreas && (
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Areas for Improvement</h3>
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {Array.isArray(aiInsights.gapAreas)
                      ? aiInsights.gapAreas.map((area, index) => (
                          <div key={index} className="rounded-lg bg-red-50 p-4 border border-red-200">
                            <p className="font-medium text-red-900">{area}</p>
                          </div>
                        ))
                      : (
                        <div className="rounded-lg bg-red-50 p-4 border border-red-200">
                          <p className="text-red-900">{aiInsights.gapAreas}</p>
                        </div>
                      )}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 px-6 py-4">
              <button
                onClick={() => setAiInsights(null)}
                className="rounded-lg bg-orange-600 px-6 py-2 font-semibold text-white hover:bg-orange-700 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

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
    </div>
  );
};

export default CollegeOverview;
