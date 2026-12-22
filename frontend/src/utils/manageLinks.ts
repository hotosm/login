// Links from Manage organizations to an organization's page. `from=manage`
// tells the page to point its breadcrumb back to the list, and the state
// carries the list's query string so going back restores its filters.

export interface ManageLinkState {
  listSearch: string;
}

/** `/org/{slug}?tab=...&from=manage`, keeping `tab` when given. */
export function orgPathFromManage(slug: string, tab?: string): string {
  const params = new URLSearchParams();
  if (tab) params.set('tab', tab);
  params.set('from', 'manage');
  return `/org/${slug}?${params}`;
}

/** The list's query string to come back to, without the open review drawer. */
export function manageLinkState(search: string): ManageLinkState {
  const params = new URLSearchParams(search);
  params.delete('review');
  const rest = params.toString();
  return { listSearch: rest ? `?${rest}` : '' };
}
