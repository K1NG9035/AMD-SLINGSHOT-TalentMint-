import React, { useState } from 'react';
import { Search } from 'lucide-react';

const CollegeStudents = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock student data
  const students = [
    { id: 'STU001', name: 'Aarav Patel', branch: 'CSE', gpa: 3.9, tokenScore: 950, status: 'Active' },
    { id: 'STU002', name: 'Priya Sharma', branch: 'ECE', gpa: 3.8, tokenScore: 920, status: 'Active' },
    { id: 'STU003', name: 'Rohan Verma', branch: 'CSE', gpa: 3.85, tokenScore: 895, status: 'Active' },
    { id: 'STU004', name: 'Anjali Singh', branch: 'MECH', gpa: 3.7, tokenScore: 870, status: 'Inactive' },
    { id: 'STU005', name: 'Vikram Kumar', branch: 'CSE', gpa: 3.75, tokenScore: 850, status: 'Active' },
    { id: 'STU006', name: 'Neha Gupta', branch: 'IT', gpa: 3.95, tokenScore: 930, status: 'Active' },
    { id: 'STU007', name: 'Arjun Reddy', branch: 'ECE', gpa: 3.6, tokenScore: 820, status: 'Active' },
    { id: 'STU008', name: 'Sneha Dey', branch: 'CSE', gpa: 3.88, tokenScore: 915, status: 'Active' },
  ];

  // Filter students based on search term
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    return status === 'Active'
      ? 'bg-green-100 text-green-800'
      : 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="p-8">
      {/* Header */}
      <h1 className="text-2xl font-bold text-orange-900 mb-6">Students</h1>

      {/* Search Bar */}
      <div className="mb-6 flex justify-end">
        <div className="relative w-full max-w-md">
          <input
            type="text"
            placeholder="Search students..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white py-2 pl-4 pr-10 text-sm focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500"
          />
          <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
        </div>
      </div>

      {/* Table */}
      <div className="overflow-hidden rounded-lg bg-white shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Student Name</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">ID</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Branch</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">GPA</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Token Score</th>
              <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id} className="border-b border-gray-200 hover:bg-orange-50 transition-colors">
                  <td className="px-6 py-4 text-sm text-gray-900 font-medium">{student.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.branch}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.gpa.toFixed(2)}</td>
                  <td className="px-6 py-4 text-sm font-semibold text-orange-600">{student.tokenScore}</td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${getStatusColor(student.status)}`}>
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                  No students found matching your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Results Summary */}
      <div className="mt-4 text-sm text-gray-600">
        Showing {filteredStudents.length} of {students.length} students
      </div>
    </div>
  );
};

export default CollegeStudents;
