import React from 'react';

export function ServiceCardSkeletonGrid({ count = 6 }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
    >
      <span className="sr-only">Loading service catalog...</span>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="bg-white rounded-3xl border border-navy-100 overflow-hidden shadow-sm flex flex-col justify-between motion-safe:animate-pulse"
        >
          <div>
            {/* Matches real card h-48 image container */}
            <div className="relative h-48 bg-navy-100">
              <div className="absolute top-4 left-4 h-6 w-24 rounded-full bg-white/80" />
            </div>

            {/* Matches real card p-6 body */}
            <div className="p-6 space-y-3">
              <div className="h-4 w-36 rounded-md bg-navy-100" />
              <div className="h-6 w-4/5 rounded-lg bg-navy-200/80" />
              <div className="space-y-2 pt-1">
                <div className="h-3.5 w-full rounded bg-navy-100" />
                <div className="h-3.5 w-5/6 rounded bg-navy-100" />
                <div className="h-3.5 w-2/3 rounded bg-navy-100" />
              </div>

              <div className="pt-3 border-t border-navy-100 space-y-2">
                <div className="flex justify-between">
                  <div className="h-3.5 w-32 rounded bg-navy-100" />
                  <div className="h-3.5 w-14 rounded bg-navy-200" />
                </div>
                <div className="flex justify-between">
                  <div className="h-3.5 w-28 rounded bg-navy-100" />
                  <div className="h-3.5 w-14 rounded bg-navy-200" />
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 pt-0">
            <div className="w-full h-10 rounded-xl bg-primary-100/70" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function WizardServiceSkeletonGrid({ count = 6 }) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      <span className="sr-only">Loading services...</span>
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          className="p-4 rounded-2xl border border-navy-100 bg-white flex items-start gap-4 motion-safe:animate-pulse"
        >
          <div className="w-12 h-12 rounded-xl bg-navy-100 shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <div className="h-3.5 w-20 rounded bg-primary-100" />
              <div className="h-4 w-14 rounded bg-navy-200" />
            </div>
            <div className="h-4 w-4/5 rounded bg-navy-200/80" />
            <div className="h-3 w-full rounded bg-navy-100" />
            <div className="h-3 w-3/4 rounded bg-navy-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
