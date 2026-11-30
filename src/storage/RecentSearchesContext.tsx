import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

type RecentSearchesContextValue = {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
};

const RecentSearchesContext = createContext<RecentSearchesContextValue | null>(null);

/**
 * Provides a shared recent-searches list across all screens,
 * loading once on mount and persisting on add/remove.
 */
export function RecentSearchesProvider({ children }: { children: React.ReactNode }) {
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    let mounted = true;
    loadRecent().then((stored) => {
      if (mounted) {
        setRecent(stored);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  const add = useCallback((city: string) => {
    setRecent((prev) => {
      const next = addRecent(prev, city);
      void saveRecent(next);
      return next;
    });
  }, []);

  const remove = useCallback((city: string) => {
    setRecent((prev) => {
      const next = removeRecent(prev, city);
      void saveRecent(next);
      return next;
    });
  }, []);

  return (
    <RecentSearchesContext.Provider value={{ recent, add, remove }}>
      {children}
    </RecentSearchesContext.Provider>
  );
}

/**
 * Accesses the shared recent-searches state and actions.
 */
export function useRecentSearches(): RecentSearchesContextValue {
  const ctx = useContext(RecentSearchesContext);
  if (!ctx) {
    throw new Error('useRecentSearches must be used within RecentSearchesProvider');
  }
  return ctx;
}
