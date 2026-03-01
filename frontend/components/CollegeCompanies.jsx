import React from 'react';
import { Building2 } from 'lucide-react';

const CollegeCompanies = () => {
  // Mock company data
  const companies = [
    {
      id: 1,
      name: 'Google',
      activeRoles: 5,
      matchScore: 94,
      logo: '🔵',
    },
    {
      id: 2,
      name: 'JPMorgan Chase',
      activeRoles: 8,
      matchScore: 88,
      logo: '🔷',
    },
    {
      id: 3,
      name: 'Amazon',
      activeRoles: 6,
      matchScore: 91,
      logo: '🟠',
    },
    {
      id: 4,
      name: 'Microsoft',
      activeRoles: 7,
      matchScore: 89,
      logo: '🟦',
    },
    {
      id: 5,
      name: 'Goldman Sachs',
      activeRoles: 4,
      matchScore: 82,
      logo: '⬜',
    },
    {
      id: 6,
      name: 'McKinsey & Company',
      activeRoles: 5,
      matchScore: 85,
      logo: '🟪',
    },
    {
      id: 7,
      name: 'Deloitte',
      activeRoles: 9,
      matchScore: 90,
      logo: '🟩',
    },
    {
      id: 8,
      name: 'Accenture',
      activeRoles: 7,
      matchScore: 87,
      logo: '🔴',
    },
  ];

  const getMatchScoreColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    return 'text-orange-600';
  };

  const getMatchScoreBgColor = (score) => {
    if (score >= 90) return 'bg-green-50';
    if (score >= 80) return 'bg-blue-50';
    return 'bg-orange-50';
  };

  return (
    <div className="p-8">
      {/* Header */}
      <h1 className="text-2xl font-bold text-orange-900 mb-6">Companies</h1>

      {/* Companies List */}
      <div className="space-y-4">
        {companies.map((company) => (
          <div
            key={company.id}
            className="rounded-lg bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              {/* Left Side - Logo, Name, Active Roles */}
              <div className="flex items-center gap-4">
                {/* Logo Placeholder */}
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gray-100 text-2xl flex-shrink-0">
                  {company.logo}
                </div>

                {/* Company Info */}
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{company.name}</h3>
                  <p className="text-sm text-gray-600">
                    {company.activeRoles} Active Role{company.activeRoles > 1 ? 's' : ''}
                  </p>
                </div>
              </div>

              {/* Right Side - Match Score */}
              <div className={`flex flex-col items-center rounded-lg p-4 ${getMatchScoreBgColor(company.matchScore)}`}>
                <p className="text-xs font-semibold text-gray-700 uppercase tracking-wide mb-1">Match Score</p>
                <p className={`text-2xl font-bold ${getMatchScoreColor(company.matchScore)}`}>
                  {company.matchScore}%
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-8 rounded-lg bg-orange-50 p-6">
        <div className="flex items-center gap-3">
          <Building2 className="h-6 w-6 text-orange-600" />
          <div>
            <p className="font-semibold text-gray-900">
              {companies.length} companies actively hiring from your college
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Your student body aligns well with {companies.filter((c) => c.matchScore >= 85).length} of these companies
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollegeCompanies;
