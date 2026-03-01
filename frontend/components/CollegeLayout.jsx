import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, Users, Home, Building2, LogOut } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const CollegeLayout = () => {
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
      <main className="flex-1 h-full overflow-y-auto bg-orange-50">
        <Outlet />
      </main>
    </div>
  );
};

export default CollegeLayout;
