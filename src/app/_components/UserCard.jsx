'use client';

import React, { useContext, useMemo } from 'react';
import { UserContext }  from '../UserProvider';
import ClientErrorBoundary from '../ClientErrorBoundary';
import ErrorFallback from '../ErrorFallbalck';

const UserCardItem = React.memo(
  function UserCardItem({ u, idx }) {
    return (
      <article
        className="relative overflow-hidden rounded-2xl bg-white/80 p-4 sm:p-5 shadow-md transition-transform transform motion-safe:hover:scale-105 motion-safe:hover:-translate-y-1 motion-safe:hover:shadow-2xl ring-1 ring-transparent hover:ring-indigo-200"
        aria-label={u.name ?? `User ${idx + 1}`}
      >
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
        

          <div className="flex-1 min-w-0">
            <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-tight truncate">
              {u.name ?? 'No user name'}
            </h3>
            <p className="text-sm sm:text-sm text-slate-500 dark:text-slate-300 truncate">
              {u.email ?? 'User has no email'}
            </p>

            <div className="mt-2 text-sm sm:text-sm text-slate-600 dark:text-slate-300 space-y-1">
              <div className="truncate">
                <span className="font-medium">Company:</span> {u.company?.name ?? 'User has no company name'}
              </div>
              <div className="truncate">
                <span className="font-medium">Phone:</span> {u.phone ?? 'User has no phone number'}
              </div>
            </div>
          </div>
        </div>

      </article>
    );
  },
  (prev, next) =>
    prev.u.id === next.u.id &&
    prev.u.name === next.u.name &&
    prev.u.email === next.u.email &&
    prev.u.phone === next.u.phone &&
    prev.u.company?.name === next.u.company?.name
);

function UserCardComponent() {
  const { users = [], filteredUsers = [], loading, error, refresh } = useContext(UserContext);

  const list = useMemo(() => (filteredUsers.length ? filteredUsers : users), [filteredUsers, users]);

  const rendered = useMemo(() => list.map((u, idx) => <UserCardItem key={u.id ?? idx} u={u} idx={idx} />), [list]);

  return (
    <ClientErrorBoundary onReset={() => refresh?.()} fallback={({ error, reset }) => <ErrorFallback error={error} reset={reset} />}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {loading && <div className="p-4 text-slate-500">Loading users…</div>}
        {error && (
          <div className="text-red-600 bg-red-50 p-3 rounded-md mb-4">
            Failed to load users. <button className="underline" onClick={() => refresh?.()}>Retry</button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {rendered.length ? rendered : <div className="text-slate-500 col-span-full px-4 py-6">No users found.</div>}
        </div>
      </div>
    </ClientErrorBoundary>
  );
}

export default React.memo(UserCardComponent);