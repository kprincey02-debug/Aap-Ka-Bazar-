import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { Search, X } from 'lucide-react';
import { SearchSuggestions } from './SearchSuggestions';
import type { SearchCatalogItem } from './types';

export interface SearchBarProps {
  catalogItems?: SearchCatalogItem[];
  onNavigate?: (href: string) => void;
  onSearch?: (query: string) => void;
  placeholder?: string;
  compact?: boolean;
}

export function SearchBar({
  catalogItems = [],
  onNavigate,
  onSearch,
  placeholder = 'Search for groceries, dry fruits, snacks and more...',
  compact = false,
}: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const trimmedQuery = query.trim();

  const suggestions = useMemo(() => {
    if (!trimmedQuery || catalogItems.length === 0) {
      return [];
    }
    const lower = trimmedQuery.toLowerCase();
    return catalogItems
      .filter((item) => {
        const nameMatch = item.name.toLowerCase().includes(lower);
        const categoryMatch = item.category?.toLowerCase().includes(lower) ?? false;
        return nameMatch || categoryMatch;
      })
      .slice(0, 8);
  }, [catalogItems, trimmedQuery]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('touchstart', handlePointerDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('touchstart', handlePointerDown);
    };
  }, []);

  const submitSearch = (value: string) => {
    const nextQuery = value.trim();
    if (!nextQuery) {
      inputRef.current?.focus();
      return;
    }
    setIsOpen(false);
    setActiveIndex(-1);

    const targetHref = `/shop?q=${encodeURIComponent(nextQuery)}`;
    if (onSearch) {
      onSearch(nextQuery);
    }
    if (onNavigate) {
      onNavigate(targetHref);
    } else {
      window.location.assign(targetHref);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitSearch(query);
  };

  const handleSelectItem = (item: SearchCatalogItem) => {
    setQuery(item.name);
    setIsOpen(false);
    setActiveIndex(-1);

    if (onNavigate) {
      onNavigate(item.href);
    } else {
      window.location.assign(item.href);
    }
  };

  const handleClear = () => {
    setQuery('');
    setActiveIndex(-1);
    setIsOpen(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Escape') {
      setIsOpen(false);
      setActiveIndex(-1);
      return;
    }

    if (!isOpen || suggestions.length === 0) {
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev < suggestions.length - 1 ? prev + 1 : 0,
      );
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) =>
        prev > 0 ? prev - 1 : suggestions.length - 1,
      );
    } else if (event.key === 'Enter' && activeIndex >= 0) {
      event.preventDefault();
      handleSelectItem(suggestions[activeIndex]);
    }
  };

  const showDropdown = isOpen && trimmedQuery.length > 0;

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Search store"
        className={`flex w-full items-center rounded-[12px] border border-akb-border bg-akb-white shadow-[0_2px_8px_rgba(32,33,36,0.04)] transition-[border-color,box-shadow] duration-200 focus-within:border-akb-blue focus-within:shadow-[0_0_0_3px_rgba(52,56,184,0.12)] ${
          compact ? 'h-[46px] pl-3 pr-1' : 'h-[50px] pl-4 pr-1.5'
        }`}
      >
        <Search
          className={`shrink-0 text-akb-muted ${compact ? 'h-[18px] w-[18px]' : 'h-5 w-5'}`}
          aria-hidden="true"
        />

        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => {
            if (trimmedQuery.length > 0) {
              setIsOpen(true);
            }
          }}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search for groceries, dry fruits, snacks and more"
          aria-autocomplete="list"
          aria-expanded={showDropdown}
          aria-controls={showDropdown ? listboxId : undefined}
          autoComplete="off"
          className={`min-w-0 flex-1 bg-transparent font-body font-normal text-akb-text placeholder:text-akb-muted focus:outline-none [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden ${
            compact ? 'px-2.5 text-[14px]' : 'px-3 text-[14.5px]'
          }`}
        />

        {query.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="mr-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] text-akb-muted transition-colors duration-150 hover:bg-akb-surface hover:text-akb-text"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <button
          type="submit"
          aria-label="Submit search"
          className={`inline-flex shrink-0 items-center justify-center rounded-[8px] bg-akb-blue font-display font-semibold text-akb-white transition-colors duration-150 hover:bg-akb-blue-hover active:scale-[0.99] whitespace-nowrap ${
            compact
              ? 'h-[36px] px-3.5 text-[13px]'
              : 'h-[38px] px-5 text-[14px]'
          }`}
        >
          Search
        </button>
      </form>

      {showDropdown && (
        <SearchSuggestions
          id={listboxId}
          query={query}
          items={suggestions}
          hasCatalog={catalogItems.length > 0}
          activeIndex={activeIndex}
          onSelectItem={handleSelectItem}
          onSubmitQuery={submitSearch}
        />
      )}
    </div>
  );
}
