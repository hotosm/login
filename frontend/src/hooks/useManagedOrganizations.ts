import { useCallback, useEffect, useRef, useState } from 'react';
import type { GroupResponse } from '../types/groups';
import { backendUrl, readError } from '../utils/api';
import { useOrgModeration } from './useOrgModeration';

export const ORGS_PAGE_SIZE = 20;

export type OrgStatusFilter = 'all' | 'needs_review' | 'approved' | 'rejected';
export type OrgVerifiedFilter = 'any' | 'true' | 'false';

export type OrgStatusCounts = Record<OrgStatusFilter, number>;

export interface ManagedOrganizationsParams {
  search: string;
  status: OrgStatusFilter;
  verified: OrgVerifiedFilter;
  page: number;
}

const EMPTY_COUNTS: OrgStatusCounts = {
  all: 0,
  needs_review: 0,
  approved: 0,
  rejected: 0,
};

// Query params the status filter adds to GET /admin/organizations
const STATUS_PARAMS: Record<OrgStatusFilter, Record<string, string>> = {
  all: {},
  needs_review: { pending_action: 'true' },
  approved: { status: 'approved' },
  rejected: { status: 'rejected' },
};

// Every organization plus the moderation actions on them
// (GET/POST /admin/organizations*, admin or account manager only).
// Search, filters and page come from the caller (the URL); this only fetches.
// Actions throw on failure so each screen can pick its own error surface.
export function useManagedOrganizations(
  enabled: boolean,
  { search, status, verified, page }: ManagedOrganizationsParams,
) {
  const [organizations, setOrganizations] = useState<GroupResponse[]>([]);
  const [total, setTotal] = useState(0);
  const [counts, setCounts] = useState<OrgStatusCounts>(EMPTY_COUNTS);
  const [loading, setLoading] = useState(false);
  // False until the first response lands, for a first-load spinner
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unauthorized, setUnauthorized] = useState(false);
  // Bumped by `refresh` to re-run the fetch effect with the same params
  const [reloadKey, setReloadKey] = useState(0);
  // Resolves the pending `refresh` once the re-fetch it triggered settles
  const refreshDone = useRef<(() => void) | null>(null);
  const moderation = useOrgModeration();

  // biome-ignore lint/correctness/useExhaustiveDependencies: reloadKey only re-runs the fetch for refresh()
  useEffect(() => {
    if (!enabled) return;
    // Each fetch aborts the previous one, so a slow stale response can never
    // overwrite the results for the current params.
    const controller = new AbortController();
    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({
          page: String(page),
          page_size: String(ORGS_PAGE_SIZE),
          ...STATUS_PARAMS[status],
        });
        if (verified !== 'any') params.set('verified', verified);
        const term = search.trim();
        if (term) params.set('search', term);
        const response = await fetch(
          `${backendUrl}/admin/organizations?${params}`,
          { credentials: 'include', signal: controller.signal },
        );
        // Session expired — the caller sends the user back to login
        if (response.status === 401) {
          setUnauthorized(true);
          setLoading(false);
          return;
        }
        if (!response.ok) throw new Error(await readError(response));
        const data = await response.json();
        // The previous list stays on screen until this replaces it
        setOrganizations(data.items || []);
        setTotal(data.total || 0);
        setCounts({ ...EMPTY_COUNTS, ...data.counts });
        setLoaded(true);
        setLoading(false);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(
          err instanceof Error ? err.message : 'Failed to load organizations',
        );
        setLoaded(true);
        setLoading(false);
      } finally {
        if (!controller.signal.aborted) {
          refreshDone.current?.();
          refreshDone.current = null;
        }
      }
    };
    load();
    return () => controller.abort();
  }, [enabled, search, status, verified, page, reloadKey]);

  // Re-fetches the current params (e.g. after a moderation action)
  const refresh = useCallback(
    () =>
      new Promise<void>((resolve) => {
        refreshDone.current = resolve;
        setReloadKey((key) => key + 1);
      }),
    [],
  );

  const post = useCallback(
    async (path: string, body?: unknown) => {
      const response = await fetch(`${backendUrl}${path}`, {
        method: 'POST',
        credentials: 'include',
        ...(body !== undefined
          ? {
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(body),
            }
          : {}),
      });
      if (!response.ok) throw new Error(await readError(response));
      await refresh();
    },
    [refresh],
  );

  const approve = useCallback(
    (orgId: string) => post(`/admin/organizations/${orgId}/approve`),
    [post],
  );

  const reject = useCallback(
    (orgId: string, reason?: string) =>
      post(`/admin/organizations/${orgId}/reject`, { reason }),
    [post],
  );

  const approveName = useCallback(
    (orgId: string) => post(`/admin/organizations/${orgId}/approve-name`),
    [post],
  );

  const rejectName = useCallback(
    (orgId: string) => post(`/admin/organizations/${orgId}/reject-name`),
    [post],
  );

  const { verify: verifyOrg, unverify: unverifyOrg } = moderation;

  const verify = useCallback(
    async (orgId: string) => {
      await verifyOrg(orgId);
      await refresh();
    },
    [verifyOrg, refresh],
  );

  const unverify = useCallback(
    async (orgId: string) => {
      await unverifyOrg(orgId);
      await refresh();
    },
    [unverifyOrg, refresh],
  );

  return {
    organizations,
    total,
    totalPages: Math.ceil(total / ORGS_PAGE_SIZE),
    counts,
    loading,
    loaded,
    error,
    unauthorized,
    refresh,
    approve,
    reject,
    approveName,
    rejectName,
    verify,
    unverify,
  };
}
