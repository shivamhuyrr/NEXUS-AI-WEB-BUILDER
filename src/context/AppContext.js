import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext(null);

const THEME_KEY = 'nexus_theme';
const USER_KEY = 'nexus_user';

function getBuildsStorageKey(user) {
  if (user && user.email) {
    return `nexus_builds_${user.email.toLowerCase().trim()}`;
  }
  return 'nexus_builds_guest';
}

function readJsonFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem(THEME_KEY) || 'dark';
    } catch {
      return 'dark';
    }
  });

  const [user, setUser] = useState(() => readJsonFromStorage(USER_KEY, null));
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [builds, setBuilds] = useState(() =>
    readJsonFromStorage(getBuildsStorageKey(readJsonFromStorage(USER_KEY, null)), [])
  );

  // Sync dark class on <html> and persist theme
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  // Reload personalized build history whenever the signed-in user changes
  useEffect(() => {
    const key = getBuildsStorageKey(user);
    setBuilds(readJsonFromStorage(key, []));
  }, [user]);

  const toggleTheme = useCallback(() => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const openAuthModal = useCallback(() => setIsAuthModalOpen(true), []);
  const closeAuthModal = useCallback(() => setIsAuthModalOpen(false), []);

  const signIn = useCallback(({ name, email }) => {
    const normalizedUser = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
    };
    setUser(normalizedUser);
    try {
      localStorage.setItem(USER_KEY, JSON.stringify(normalizedUser));
    } catch {
      // Ignore storage errors
    }
    setIsAuthModalOpen(false);
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(USER_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const saveBuild = useCallback((buildData) => {
    setBuilds(prev => {
      const existingIndex = prev.findIndex(b => b.id === buildData.id);
      const next =
        existingIndex >= 0
          ? prev.map((b, idx) => (idx === existingIndex ? { ...b, ...buildData } : b))
          : [buildData, ...prev];
      try {
        localStorage.setItem(getBuildsStorageKey(user), JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, [user]);

  const deleteBuild = useCallback((buildId) => {
    setBuilds(prev => {
      const next = prev.filter(b => b.id !== buildId);
      try {
        localStorage.setItem(getBuildsStorageKey(user), JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, [user]);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        user,
        isAuthModalOpen,
        openAuthModal,
        closeAuthModal,
        signIn,
        signOut,
        builds,
        saveBuild,
        deleteBuild,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useAppContext must be used inside an AppProvider');
  }
  return ctx;
}
