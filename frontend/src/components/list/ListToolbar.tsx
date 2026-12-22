import type { ReactNode } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import Input from '../forms/Input';
import Button from '../shared/Button';

interface ListToolbarProps {
  query: string;
  onQueryChange: (value: string) => void;
  /** Enter: search without waiting for the debounce. */
  onSearchNow: () => void;
  searchLabel: string;
  searchPlaceholder?: string;
  /** Results under the current search and filters. */
  count: number;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  /** Filter controls, right of the search. */
  children?: ReactNode;
}

// Search on the left, filters on the right, and a results line underneath.
function ListToolbar({
  query,
  onQueryChange,
  onSearchNow,
  searchLabel,
  searchPlaceholder,
  count,
  hasActiveFilters,
  onClearFilters,
  children,
}: ListToolbarProps) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-end gap-3">
        <Input
          className="flex-1 min-w-[16rem]"
          type="search"
          label={searchLabel}
          placeholder={searchPlaceholder}
          withClear
          value={query}
          onValueChange={onQueryChange}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              onSearchNow();
            }
          }}
        />
        {children}
      </div>
      <div className="flex items-center gap-2 min-h-8 text-xs text-hot-gray-500">
        <span aria-live="polite">{t('resultsCount', { count })}</span>
        {hasActiveFilters && (
          <Button appearance="plain" size="small" onClick={onClearFilters}>
            {t('clearFilters')}
          </Button>
        )}
      </div>
    </div>
  );
}

export default ListToolbar;
