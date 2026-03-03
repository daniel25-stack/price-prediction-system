import { useState } from 'react';
import { AuthContext } from './auth-context';

// Simulated user store (replace with real API calls)
const MOCK_USER = { id: '1', name: 'Ada User', email: 'ada@example.com' };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = sessionStorage.getItem('auth_user');
    return stored ? JSON.parse(stored) : null;
  });

  function persist(u) {
    setUser(u);
    if (u) sessionStorage.setItem('auth_user', JSON.stringify(u));
    else sessionStorage.removeItem('auth_user');
  }

  async function login(email, password) {
    // Replace with real API call
    if (email && password) {
      persist({ ...MOCK_USER, email });
      return true;
    }
    return false;
  }

  async function register(name, email) {
    persist({ ...MOCK_USER, name, email });
    return true;
  }

  function logout() {
    persist(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}
