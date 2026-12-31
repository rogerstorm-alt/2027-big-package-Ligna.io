import { useState } from 'react';
import { CORE_SYSTEMS } from '../data/offer';
import type { SystemCategory } from '../types';

const FILTER_TABS: { id: SystemCategory; label: string }[] = [
  { id: 'all', label: 'All 14 Systems' },
  { id: 'website', label: 'Website & Capture' },
  { id: 'automation', label: 'CRM & Follow-Up' },
  { id: 'growth', label: 'Reviews & Growth' },
];

export function CoreSystems() {
  const [filter, setFilter] = useState<SystemCategory>('all');

  const visible =
    filter === 'all'
      ? CORE_SYSTEMS
      : CORE_SYSTEMS.filter((item) => item.category === filter);

  return (
    <section className="py-12 lg:py-16 bg-[#0F1318]">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <p className="text-sm text-[#9CA3AF]">
            Showing <span className="font-mono tabular-nums text-[#F3F4F6]">{visible.length}</span> of 14 included systems
          </p>

          <div
            role="tablist"
            aria-label="Filter included systems"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#141920] border border-[#262E3B] rounded-md self-start sm:self-auto"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[38px] px-3 py-1.5 text-xs font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#2563EB] text-white'
                      : 'text-[#9CA3AF] hover:text-[#F3F4F6]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 border-t border-[#262E3B]">
          {visible.map((system) => (
            <div
              key={system.number}
              className="py-6 border-b border-[#262E3B] flex items-start gap-4 sm:gap-5"
            >
              <span className="font-mono text-sm font-medium tabular-nums text-[#60A5FA] pt-0.5 shrink-0">
                {system.number}.
              </span>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-2 text-xs text-[#8B95A5] mb-1">
                  <span>{system.groupLabel}</span>
                </div>
                <h2 className="font-display text-lg font-semibold text-[#F3F4F6] leading-snug">
                  {system.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#9CA3AF]">
                  {system.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
