'use client';

import React, { useContext } from 'react';
import { UserContext } from './UserProvider';
export default function ErrorFallbalck({ error, reset }) {
  const { refresh } = useContext(UserContext);

  return (
    <div role="alert" className="p-4 bg-red-50 text-red-700 rounded-md">
      <div className="font-semibold">Something went wrong</div>
      <div className="mt-1 text-sm text-red-700">{error?.message ?? 'Unknown error'}</div>

      <div className="mt-3 flex gap-2">
        <button
          onClick={() => {
            // first refresh data from context, then attempt to recover the error boundary
            if (refresh) refresh();
            if (reset) reset();
          }}
          className="px-3 py-1 rounded bg-indigo-600 text-white"
        >
          Retry
        </button>

        <button
          onClick={() => {
            // allows user to dismiss the error fallback UI
            if (reset) reset();
          }}
          className="px-3 py-1 rounded border"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}