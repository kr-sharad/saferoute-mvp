import { createContext, useContext, useEffect, useState } from 'react';
import {
  subscribeAuth,
  getUserProfile,
  isFirebaseConfigured,
} from '../services/firebase';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoMode] = useState(!isFirebaseConfigured());

  useEffect(() => {
    const stored = localStorage.getItem('saferoute_demo_user');
    if (demoMode && stored) {
      try {
        const parsed = JSON.parse(stored);
        setUser(parsed);
        setProfile(parsed);
        setLoading(false);
        return;
      } catch {
        localStorage.removeItem('saferoute_demo_user');
      }
    }

    const unsub = subscribeAuth(async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        const p = await getUserProfile(firebaseUser.uid);
        setProfile(
          p || {
            uid: firebaseUser.uid,
            name: firebaseUser.displayName || 'User',
            email: firebaseUser.email,
          }
        );
      } else if (!demoMode) {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });

    return unsub;
  }, [demoMode]);

  const loginDemo = (data) => {
    const demoUser = {
      uid: 'demo-user',
      email: data.email,
      displayName: data.name,
      ...data,
    };
    localStorage.setItem('saferoute_demo_user', JSON.stringify(demoUser));
    setUser(demoUser);
    setProfile(demoUser);
    setDemoMode(true);
  };

  const logout = async () => {
    localStorage.removeItem('saferoute_demo_user');
    setUser(null);
    setProfile(null);
    if (!demoMode) {
      const { logOut } = await import('../services/firebase');
      await logOut();
    }
  };

  const value = {
    user,
    profile,
    loading,
    demoMode,
    setProfile,
    loginDemo,
    logout,
    isAuthenticated: Boolean(user),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
