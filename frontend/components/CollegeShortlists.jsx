import React from 'react';
import { ArrowRight } from 'lucide-react';

const CollegeShortlists = () => {
  // Mock shortlist data
  const shortlists = [
    {
      id: 1,
      company: 'JPMC Summer Analyst',
      dateGenerated: '2024-02-15',
      criteria: ['CSE', 'CGPA > 3.5', 'DSA Skills'],
      selectedCount: 42,
    },
    {
      id: 2,
      company: 'Google Internship',
      dateGenerated: '2024-02-10',
      criteria: ['Any Branch', 'CGPA > 3.7', 'AI/ML Experience'],
      selectedCount: 28,
    },
    {
      id: 3,
      company: 'Amazon Internship',
      dateGenerated: '2024-02-08',
      criteria: ['CSE', 'CGPA > 3.4', 'Java/Python'],
      selectedCount: 55,
    },
    {
      id: 4,
      company: 'Microsoft Internship',
      dateGenerated: '2024-02-05',
      criteria: ['CSE/IT', 'CGPA > 3.6', 'Problem Solving'],
      selectedCount: 37,
    },
    {
      id: 5,
      company: 'Goldman Sachs Analyst',
      dateGenerated: '2024-02-01',
      criteria: ['Any Branch', 'CGPA > 3.8', 'Finance Background'],
      selectedCount: 18,
    },
    {
      id: 6,
      company: 'McKinsey Internship',
      dateGenerated: '2024-01-28',
      criteria: ['Any Branch', 'CGPA > 3.6', 'Communication Skills'],
      selectedCount: 25,
    },
  ];

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <h1 className="text-2xl font-bold text-orange-900 mb-6">Shortlists</h1>

      {/* Shortlist Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {shortlists.map((shortlist) => (
          <div key={shortlist.id} className="rounded-lg bg-white p-6 shadow-sm hover:shadow-md transition-shadow">
            {/* Company Name */}
            <h3 className="text-lg font-bold text-gray-900 mb-2">{shortlist.company}</h3>

            {/* Date Generated */}
            <p className="text-sm text-gray-500 mb-4">Generated on {formatDate(shortlist.dateGenerated)}</p>

            {/* Criteria Pills */}
            <div className="mb-6">
              <p className="text-xs font-semibold text-gray-700 mb-3 uppercase tracking-wide">Criteria Applied</p>
              <div className="flex flex-wrap gap-2">
                {shortlist.criteria.map((criterion, index) => (
                  <span
                    key={index}
                    className="inline-block rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700"
                  >
                    {criterion}
                  </span>
                ))}
              </div>
            </div>

            {/* View Candidates Button */}
            <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-orange-600 px-4 py-3 font-semibold text-white hover:bg-orange-700 transition-colors">
              View {shortlist.selectedCount} Selected Candidates
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Empty State Message */}
      {shortlists.length === 0 && (
        <div className="rounded-lg bg-white p-12 text-center shadow-sm">
          <p className="text-gray-500">No shortlists created yet.</p>
        </div>
      )}
    </div>
  );
};

export default CollegeShortlists;
