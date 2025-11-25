'use client';

import React, { useContext, useCallback } from 'react';
import { UserContext } from '../UserProvider';

function CompanyFilter() {
  const { companies = [], companyFilter = '', setCompanyFilter } = useContext(UserContext);

  const onChange = useCallback((e) => {
    const v = e.target.value;
    setCompanyFilter(v === 'all' ? '' : v);
  }, [setCompanyFilter]);

  const onReset = useCallback(() => {
    setCompanyFilter('');
  }, [setCompanyFilter]);

  return (
    <div className="mb-6">

      <div className="flex items-center gap-3">
        <select
          value={companyFilter === '' ? 'all' : companyFilter}
          onChange={onChange}
          className="w-full sm:w-auto px-3 py-2 rounded-lg border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
          aria-label="Filter users by company"
        >
          <option value="all">Company Names</option>
          {companies.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={onReset}
          disabled={companyFilter === ''}
          className={`px-3 py-2 rounded-lg text-sm font-medium ${
            companyFilter === '' ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-indigo-600 text-white hover:bg-indigo-500'
          }`}
          title="Reset company filter"
          aria-label="Reset company filter"
        >
          Reset
        </button>
      </div>
    </div>
  );
}

export default React.memo(CompanyFilter);