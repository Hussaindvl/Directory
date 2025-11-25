import dynamic from 'next/dynamic';
import React, { Suspense } from 'react';

const SearchBar = dynamic(() => import('./_components/SearchBar'), { suspense: true });
const CompanyFilter = dynamic(() => import('./_components/CompanyFilter'), { suspense: true });
const UserCard = dynamic(() => import('./_components/UserCard'), { suspense: true });

export default function Home() {
  return (
    <main>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Suspense fallback={<div className="p-2 text-sm text-slate-500">Loading search…</div>}>
          {/* center wrapper for search and filter */}
          <div className="w-full max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-4">
            <SearchBar />
            <CompanyFilter />
          </div>
        </Suspense>

        <Suspense fallback={<div className="p-6 text-sm text-slate-500">Loading users…</div>}>
          <UserCard />
        </Suspense>
      </div>
    </main>
  );
}