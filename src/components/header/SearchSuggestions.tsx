import { ArrowUpRight, Search } from 'lucide-react';
import type { SearchCatalogItem } from './types';

export interface SearchSuggestionsProps {
  id: string;
  query: string;
  items: SearchCatalogItem[];
  hasCatalog: boolean;
  activeIndex: number;
  onSelectItem: (item: SearchCatalogItem) => void;
  onSubmitQuery: (query: string) => void;
}

export function SearchSuggestions({
  id,
  query,
  items,
  hasCatalog,
  activeIndex,
  onSelectItem,
  onSubmitQuery,
}: SearchSuggestionsProps) {
  const trimmed = query.trim();
  if (!trimmed) {
    return null;
  }

  return (
    <div
      id={id}
      role="listbox"
      aria-label="Search suggestions"
      className="absolute top-[calc(100%+6px)] right-0 left-0 z-50 overflow-hidden rounded-[12px] border border-akb-border bg-akb-white shadow-[0_12px_32px_rgba(32,33,36,0.10)]"
    >
      {items.length > 0 ? (
        <ul className="max-h-[300px] overflow-y-auto py-1.5">
          {items.map((item, index) => {
            const isActive = index === activeIndex;
            return (
              <li
                key={item.id}
                role="option"
                aria-selected={isActive}
              >
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => onSelectItem(item)}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors duration-150 ${
                    isActive
                      ? 'bg-akb-surface text-akb-blue'
                      : 'text-akb-text hover:bg-akb-surface'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Search
                      className="h-4 w-4 shrink-0 text-akb-muted"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-body text-[14px] font-normal text-akb-text">
                        {item.name}
                      </p>
                      {item.category && (
                        <p className="truncate font-body text-[12px] font-normal text-akb-muted">
                          {item.category}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-akb-muted"
                    aria-hidden="true"
                  />
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="px-4 py-4">
          <p className="font-display text-[13.5px] font-medium text-akb-text">
            {hasCatalog
              ? `No matching items found for “${trimmed}”`
              : `No live suggestions available yet for “${trimmed}”`}
          </p>
          <p className="mt-1 font-body text-[12.5px] font-normal text-akb-muted">
            {hasCatalog
              ? 'Try another product name or browse the full store.'
              : 'Connect your store catalogue to show instant suggestions here.'}
          </p>
        </div>
      )}

      <div className="border-t border-akb-border bg-akb-surface px-3 py-2">
        <button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onSubmitQuery(trimmed)}
          className="flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-left font-display text-[13px] font-semibold text-akb-blue transition-colors duration-150 hover:bg-akb-white"
        >
          <span className="truncate">Search “{trimmed}” in shop</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
