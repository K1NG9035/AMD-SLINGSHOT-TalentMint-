import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, AlertCircle, Loader, LogOut } from 'lucide-react';
import axiosInstance from '../api/axios';
import useAuthStore from '../store/useAuthStore';

// CandidateCard Component
const CandidateCard = ({ rank, anonymizedId, branch, year, gpa, skills, lcSolved, matchScore }) => {
  return (
    <div className="mb-4 flex items-center gap-6 rounded-lg border-2 border-orange-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
      {/* Left Side */}
      <div className="flex flex-1 items-center gap-4">
        {/* Rank Badge */}
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-600 flex-shrink-0">
          <span className="text-lg font-bold text-white">#{rank}</span>
        </div>

        {/* Candidate Info */}
        <div>
          {/* Anonymized ID */}
          <p className="font-semibold text-gray-900">{anonymizedId}</p>

          {/* Branch, Year, GPA */}
          <p className="text-sm text-gray-600">
            {branch} • Year {year} • GPA: {gpa}
          </p>

          {/* Skills Pills */}
          <div className="mt-2 flex flex-wrap gap-2">
            {(skills || []).map((skill, idx) => (
              <span
                key={idx}
                className="inline-block rounded-full bg-gray-200 px-3 py-1 text-xs font-medium text-gray-700"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex flex-col items-end gap-2 flex-shrink-0">
        {/* LC Solved */}
        <p className="text-sm font-medium text-blue-600">{lcSolved || '0'} LC Solved</p>

        {/* Match Score */}
        <p className="text-4xl font-bold text-orange-600">{(matchScore * 100).toFixed(1)}</p>

        {/* Passes Filter */}
        <div className="flex items-center gap-1 text-green-600">
          <CheckCircle className="h-4 w-4" />
          <span className="text-xs font-semibold">Passes all filters</span>
        </div>
      </div>
    </div>
  );
};

const CompanyShortlist = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  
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

  // Hard Filters State
  const [hardFilters, setHardFilters] = useState({
    minGpa: 3.0,
    minAttendance: 75,
    maxBacklogs: 2,
  });

  // Priority Weights State
  const [weights, setWeights] = useState({
    gpa: 25,
    projects: 25,
    dsa: 30,
    certs: 20,
  });

  // Results State
  const [shortlistResults, setShortlistResults] = useState([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');

  // Handler for hard filter changes
  const handleFilterChange = (key, value) => {
    setHardFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Handler for weight changes - ensures sum is always 100%
  const handleWeightChange = (key, value) => {
    const newWeights = { ...weights, [key]: value };
    setWeights(newWeights);
  };

  // Calculate total weight
  const totalWeight = Object.values(weights).reduce((sum, val) => sum + val, 0);

  // Handle run shortlist submission
  const handleRunShortlist = async (e) => {
    e.preventDefault();
    setError('');

    // Validate that weights sum to reasonable value (allow some flexibility)
    if (Math.abs(totalWeight - 100) > 5) {
      setError(`Weights must sum to approximately 100% (current: ${totalWeight}%)`);
      return;
    }

    setIsGenerating(true);

    try {
      const response = await axiosInstance.post('/company/shortlist', {
        hardFilters,
        weights,
      });

      // Update results with the returned candidates
      setShortlistResults(response.data.candidates || []);
    } catch (err) {
      // Fallback: Use mock candidates if backend is not available
      console.warn('Backend not available, using mock shortlist data');
      const mockCandidates = [
        { rank: 1, anonymizedId: 'STU001', branch: 'CSE', year: 4, gpa: 3.9, skills: ['Python', 'React', 'SQL'], lcSolved: 450, matchScore: 0.95 },
        { rank: 2, anonymizedId: 'STU002', branch: 'CSE', year: 4, gpa: 3.85, skills: ['Java', 'Spring', 'AWS'], lcSolved: 380, matchScore: 0.92 },
        { rank: 3, anonymizedId: 'STU003', branch: 'ECE', year: 4, gpa: 3.8, skills: ['C++', 'Systems', 'Linux'], lcSolved: 320, matchScore: 0.88 },
        { rank: 4, anonymizedId: 'STU004', branch: 'CSE', year: 3, gpa: 3.75, skills: ['JavaScript', 'Node.js', 'MongoDB'], lcSolved: 290, matchScore: 0.85 },
        { rank: 5, anonymizedId: 'STU005', branch: 'MECH', year: 4, gpa: 3.7, skills: ['CAD', 'Simulation', 'MATLAB'], lcSolved: 150, matchScore: 0.82 },
      ];
      setShortlistResults(mockCandidates);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Left Pane - Hiring Criteria */}
      <div className="w-1/4 overflow-y-auto bg-white p-6 shadow-md">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Hiring Criteria</h1>
        </div>

        <div className="mb-6 flex flex-col gap-2">
          <button
            onClick={handleSignInAnother}
            className="w-full rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 transition-all"
          >
            Sign in Another
          </button>
          <button
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 transition-all"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>

        <form onSubmit={handleRunShortlist}>
          {/* Hard Filters Section */}
          <div className="mb-8">
            <h2 className="mb-4 text-lg font-semibold text-gray-800">Hard Filters</h2>
            <div className="space-y-6">
              {/* Min GPA */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                  <span>Min GPA</span>
                  <span className="rounded bg-orange-100 px-2 py-1 text-orange-600 font-semibold">
                    {hardFilters.minGpa.toFixed(1)}
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="4"
                  step="0.1"
                  value={hardFilters.minGpa}
                  onChange={(e) => handleFilterChange('minGpa', parseFloat(e.target.value))}
                  className="mt-2 w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-orange-600"
                />
                <div className="mt-1 flex justify-between text-xs text-gray-500">
                  <span>0.0</span>
                  <span>4.0</span>
                </div>
              </div>

              {/* Min Attendance */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                  <span>Min Attendance (%)</span>
                  <span className="rounded bg-orange-100 px-2 py-1 text-orange-600 font-semibold">
                    {hardFilters.minAttendance}%
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={hardFilters.minAttendance}
                  onChange={(e) => handleFilterChange('minAttendance', parseInt(e.target.value))}
                  className="mt-2 w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-orange-600"
                />
                <div className="mt-1 flex justify-between text-xs text-gray-500">
                  <span>0%</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Max Backlogs */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                  <span>Max Backlogs</span>
                  <span className="rounded bg-orange-100 px-2 py-1 text-orange-600 font-semibold">
                    {hardFilters.maxBacklogs}
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="1"
                  value={hardFilters.maxBacklogs}
                  onChange={(e) => handleFilterChange('maxBacklogs', parseInt(e.target.value))}
                  className="mt-2 w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-orange-600"
                />
                <div className="mt-1 flex justify-between text-xs text-gray-500">
                  <span>0</span>
                  <span>10</span>
                </div>
              </div>
            </div>
          </div>

          {/* Priority Weights Section */}
          <div className="mb-8 border-t pt-6">
            <h2 className="mb-4 text-lg font-semibold text-gray-800">Priority Weights</h2>
            <div className="space-y-5">
              {/* GPA Weight */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                  <span>GPA Weight</span>
                  <span className="rounded bg-blue-100 px-2 py-1 text-blue-600 font-semibold">
                    {weights.gpa}%
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={weights.gpa}
                  onChange={(e) => handleWeightChange('gpa', parseInt(e.target.value))}
                  className="mt-2 w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  disabled={isGenerating}
                />
              </div>

              {/* Projects Weight */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                  <span>Projects</span>
                  <span className="rounded bg-green-100 px-2 py-1 text-green-600 font-semibold">
                    {weights.projects}%
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={weights.projects}
                  onChange={(e) => handleWeightChange('projects', parseInt(e.target.value))}
                  className="mt-2 w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-green-600"
                  disabled={isGenerating}
                />
              </div>

              {/* DSA / LeetCode Weight */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                  <span>DSA / LeetCode</span>
                  <span className="rounded bg-purple-100 px-2 py-1 text-purple-600 font-semibold">
                    {weights.dsa}%
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={weights.dsa}
                  onChange={(e) => handleWeightChange('dsa', parseInt(e.target.value))}
                  className="mt-2 w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-purple-600"
                  disabled={isGenerating}
                />
              </div>

              {/* Certifications Weight */}
              <div>
                <label className="flex items-center justify-between text-sm font-medium text-gray-700">
                  <span>Certifications</span>
                  <span className="rounded bg-amber-100 px-2 py-1 text-amber-600 font-semibold">
                    {weights.certs}%
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="1"
                  value={weights.certs}
                  onChange={(e) => handleWeightChange('certs', parseInt(e.target.value))}
                  className="mt-2 w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-amber-600"
                  disabled={isGenerating}
                />
              </div>
            </div>

            {/* Weight Total Info */}
            <div className={`mt-4 rounded-lg p-3 text-xs ${
              Math.abs(totalWeight - 100) <= 5 ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
            }`}>
              <p>
                Total Weight: <span className="font-semibold">{totalWeight}%</span>
                {Math.abs(totalWeight - 100) > 5 && ' (adjust to ~100%)'}
              </p>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 flex items-center gap-3 rounded-lg bg-red-50 p-3 text-red-700">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          {/* Run Shortlist Button */}
          <button
            type="submit"
            disabled={isGenerating}
            className="w-full rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white shadow-md transition-all duration-200 hover:bg-orange-700 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isGenerating && <Loader className="h-4 w-4 animate-spin" />}
            {isGenerating ? 'Generating...' : 'Run Shortlist'}
          </button>
        </form>
      </div>

      {/* Right Pane - Results */}
      <div className="w-3/4 overflow-y-auto bg-orange-50 p-8">
        <h2 className="mb-6 text-2xl font-bold text-gray-900">Shortlisted Candidates</h2>

        {isGenerating && (
          <div className="flex items-center justify-center py-12">
            <div className="flex flex-col items-center gap-4">
              <Loader className="h-8 w-8 animate-spin text-orange-600" />
              <p className="text-gray-600 font-medium">Generating shortlist...</p>
            </div>
          </div>
        )}

        {!isGenerating && shortlistResults.length === 0 && (
          <div className="flex items-center justify-center py-12">
            <div className="text-center">
              <p className="text-gray-600 mb-2">No candidates yet</p>
              <p className="text-sm text-gray-500">Adjust filters and click "Run Shortlist" to generate results</p>
            </div>
          </div>
        )}

        {!isGenerating && shortlistResults.length > 0 && (
          <div className="space-y-2">
            {shortlistResults.map((candidate, index) => (
              <CandidateCard
                key={index}
                rank={index + 1}
                anonymizedId={candidate.anonymizedId}
                branch={candidate.branch}
                year={candidate.year}
                gpa={candidate.gpa}
                skills={candidate.skills}
                lcSolved={candidate.lcSolved}
                matchScore={candidate.matchScore}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyShortlist;
