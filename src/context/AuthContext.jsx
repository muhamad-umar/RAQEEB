import { createContext, useContext, useEffect, useState } from 'react';

const SESSION_KEY = 'raqeeb_demo_session';

export const DEMO_CITIZEN = {
  userId: 'citizen-demo-001',
  fullName: 'Muhammad Umar',
  initials: 'MU',
  email: 'citizen@raqeeb.demo',
  phoneMasked: '+92 3XX •••• 123',
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      if (session) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      } else {
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [session]);

  async function login(email, password) {
    const normalizedEmail = String(email || '').trim().toLowerCase();
    const rawPassword = String(password || '');

    // Brief realistic async indicator for UX consistency
    await new Promise((r) => setTimeout(r, 320));

    if (normalizedEmail !== 'citizen@raqeeb.demo' || rawPassword !== 'Raqeeb@123') {
      throw new Error('Invalid email or password. Use the demo citizen credentials below.');
    }

    const nextSession = {
      ...DEMO_CITIZEN,
      loggedInAt: new Date().toISOString(),
    };
    setSession(nextSession);
    return nextSession;
  }

  function logout() {
    setSession(null);
  }

  return (
    <AuthContext.Provider
      value={{
        session,
        isAuthenticated: Boolean(session),
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
