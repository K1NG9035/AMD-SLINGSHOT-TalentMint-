import { create } from 'zustand';

const useAuthStore = create((set) => ({
  user: null,
  token: null,
  role: null,
  isAuthenticated: false,

  login: (token, user) => {
    const role = user.role || null;
    set({
      token,
      user,
      role,
      isAuthenticated: true,
    });
    localStorage.setItem('authToken', token);
    localStorage.setItem('authUser', JSON.stringify(user));
    localStorage.setItem('authRole', role);
  },

  logout: () => {
    set({
      user: null,
      token: null,
      role: null,
      isAuthenticated: false,
    });
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    localStorage.removeItem('authRole');
  },

  // Hydrate store from localStorage (optional but recommended)
  hydrate: () => {
    const token = localStorage.getItem('authToken');
    const userJson = localStorage.getItem('authUser');
    const role = localStorage.getItem('authRole');

    if (token && userJson) {
      set({
        token,
        user: JSON.parse(userJson),
        role,
        isAuthenticated: true,
      });
    }
  },
}));

export default useAuthStore;
