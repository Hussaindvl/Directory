'use client';

import React, { useContext, useCallback } from 'react';
import { UserContext } from '../UserProvider';

function SearchBarComponent() {
  const { filterQuery, setFilterQuery } = useContext(UserContext);

  const onChange = useCallback((e) => setFilterQuery(e.target.value), [setFilterQuery]);
  const onClear = useCallback(() => setFilterQuery(''), [setFilterQuery]);

  return (
    <div className="mb-6 flex items-center gap-3">
      <input
        value={filterQuery}
        onChange={onChange}
        className="flex-1 px-4 py-2 rounded-lg border border-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-300"
        placeholder="Search by name..."
        aria-label="Search users by name"
      />
      <button onClick={onClear} className="px-3 py-2 rounded-md bg-indigo-600 text-white text-sm hover:bg-indigo-500" title="Clear search" type="button">
        Clear
      </button>
    </div>
  );
}

export default React.memo(SearchBarComponent);