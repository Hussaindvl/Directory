'use client';

import React, {
  createContext,
  useState,
  useEffect,
  useMemo,
  useCallback,
  useDeferredValue,
} from 'react';
import axios from 'axios';

export const UserContext = createContext({
  users: [],
  filteredUsers: [],
  filterQuery: '',
  setFilterQuery: () => {},
  companyFilter: '',
  setCompanyFilter: () => {},
  companies: [],
  loading: true,
  error: null,
  refresh: () => {},
});

export function UserProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [filterQuery, setFilterQuery] = useState('');
  const [companyFilter, setCompanyFilter] = useState(''); // '' = All
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const deferredFilterQuery = useDeferredValue(filterQuery);

  const fetchUsers = useCallback(async (signal) => {
    try {
      setLoading(true);
      const res = await axios.get('https://jsonplaceholder.typicode.com/users', { signal });
      setUsers(res.data ?? []);
      setError(null);
    } catch (err) {
      if (err.name === 'CanceledError' || err.message === 'canceled') return;
      setError(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchUsers(controller.signal);
    return () => controller.abort();
  }, [fetchUsers]);

  const refresh = useCallback(async () => {
    const controller = new AbortController();
    await fetchUsers(controller.signal);
  }, [fetchUsers]);

  const companies = useMemo(() => {
    const setOfCompanies = new Set();
    for (const u of users) {
      const n = u?.company?.name;
      if (n) setOfCompanies.add(n);
    }
    const arr = Array.from(setOfCompanies).sort((a, b) => a.localeCompare(b));
    // Keep empty string representing 'All' as first option if no selection
    return arr;
  }, [users]);

  const filteredUsers = useMemo(() => {
    const q = (deferredFilterQuery ?? '').toLowerCase().trim();
    return users.filter((u) => {
      if (companyFilter && companyFilter !== '') {
        if (u.company?.name !== companyFilter) return false;
      }
      if (!q) return true;
      return (u.name ?? '').toLowerCase().includes(q);
    });
  }, [users, deferredFilterQuery, companyFilter]);

  const value = useMemo(
    () => ({
      users,
      filteredUsers,
      filterQuery,
      setFilterQuery,
      companyFilter,
      setCompanyFilter,
      companies,
      loading,
      error,
      refresh,
    }),
    [users, filteredUsers, filterQuery, companyFilter, companies, loading, error, refresh]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}