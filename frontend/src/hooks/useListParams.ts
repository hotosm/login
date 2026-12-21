import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

type ParamValue = string | number;

export interface ListParamsOptions<T extends Record<string, ParamValue>> {
  /** Accepted values per key; anything else in the URL reads as the default. */
  allowed?: { [K in keyof T]?: readonly T[K][] };
  /**
   * Keys that hold UI state (an open drawer or form) rather than a filter:
   * setting them keeps the page, and they don't count as active filters.
   */
  uiKeys?: (keyof T)[];
}

const SEARCH_DEBOUNCE_MS = 300;
const NO_UI_KEYS: never[] = [];

/**
 * A list's state (search, filters, tabs, page...) kept in the URL, so any view
 * can be shared or reloaded as is and the browser's back button walks through
 * it. Values equal to their default are left out of the URL.
 *
 * `q` and `page` are special: `q` is the search, written with `replace` once
 * typing pauses; `page` is a number. Any change to `q` or a filter sends the
 * list back to the first page. Everything else is written with `push`.
 */
export function useListParams<
  T extends { q: string; page: number } & Record<string, ParamValue>,
>(defaults: T, options: ListParamsOptions<T> = {}) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { allowed, uiKeys = NO_UI_KEYS } = options;

  const values = useMemo(() => {
    const read = {} as T;
    for (const key of Object.keys(defaults) as (keyof T & string)[]) {
      const raw = searchParams.get(key);
      const fallback = defaults[key];
      if (raw === null) {
        read[key] = fallback;
      } else if (typeof fallback === 'number') {
        const parsed = Number.parseInt(raw, 10);
        read[key] = (
          Number.isFinite(parsed) && parsed >= 1 ? parsed : fallback
        ) as T[typeof key];
      } else {
        const options = allowed?.[key];
        read[key] = (
          options && !options.includes(raw as T[typeof key]) ? fallback : raw
        ) as T[typeof key];
      }
    }
    return read;
  }, [searchParams, defaults, allowed]);

  /** Writes `patch` over the current URL params, dropping defaults. */
  const set = useCallback(
    (patch: Partial<T>, { replace = false }: { replace?: boolean } = {}) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          const keys = Object.keys(patch) as (keyof T & string)[];
          for (const key of keys) {
            const value = patch[key];
            if (
              value === undefined ||
              value === defaults[key] ||
              value === ''
            ) {
              next.delete(key);
            } else {
              next.set(key, String(value));
            }
          }
          const resetsPage = keys.some(
            (key) => key !== 'page' && !uiKeys.includes(key),
          );
          if (resetsPage) next.delete('page');
          return next;
        },
        { replace },
      );
    },
    [setSearchParams, defaults, uiKeys],
  );

  // The search box shows what's typed right away; the URL follows once the
  // typing pauses. A `q` change from outside (back button, clear filters)
  // flows back into the box.
  const [query, setQuery] = useState(values.q);
  useEffect(() => {
    // Keeps a trailing space being typed: only a different term replaces it
    setQuery((typed) => (typed.trim() === values.q ? typed : values.q));
  }, [values.q]);

  useEffect(() => {
    if (query.trim() === values.q) return;
    const timer = setTimeout(
      () => set({ q: query.trim() } as Partial<T>, { replace: true }),
      SEARCH_DEBOUNCE_MS,
    );
    return () => clearTimeout(timer);
  }, [query, values.q, set]);

  /** Enter searches right away instead of waiting for the debounce. */
  const searchNow = useCallback(() => {
    if (query.trim() !== values.q) {
      set({ q: query.trim() } as Partial<T>, { replace: true });
    }
  }, [query, values.q, set]);

  const hasActiveFilters = (Object.keys(defaults) as (keyof T & string)[])
    .filter((key) => key !== 'page' && !uiKeys.includes(key))
    .some((key) => values[key] !== defaults[key]);

  /** Back to the bare URL: no search, filters, page or open UI. */
  const clearFilters = useCallback(() => {
    setQuery('');
    setSearchParams(new URLSearchParams());
  }, [setSearchParams]);

  return {
    values,
    set,
    query,
    setQuery,
    searchNow,
    hasActiveFilters,
    clearFilters,
  };
}
