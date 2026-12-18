import { useCallback } from 'react';
import { backendUrl, readError } from '../utils/api';

// Adding or removing HOT's verification on one organization
// (POST /admin/organizations/{id}/verify|unverify, account managers only).
// Throws with the backend's message so the caller can toast it.
export function useOrgModeration() {
  const post = useCallback(async (orgId: string, action: string) => {
    const response = await fetch(
      `${backendUrl}/admin/organizations/${orgId}/${action}`,
      { method: 'POST', credentials: 'include' },
    );
    if (!response.ok) throw new Error(await readError(response));
  }, []);

  const verify = useCallback((orgId: string) => post(orgId, 'verify'), [post]);
  const unverify = useCallback(
    (orgId: string) => post(orgId, 'unverify'),
    [post],
  );

  return { verify, unverify };
}
