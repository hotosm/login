import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import type { GroupResponse } from '../types/groups';
import { backendUrl, readError } from '../utils/api';
import { manageLinkState, orgPathFromManage } from '../utils/manageLinks';
import OrgNameChangeReviewForm from './OrgNameChangeReviewForm';
import OrgReviewForm from './OrgReviewForm';
import Button from './shared/Button';
import Drawer from './shared/Drawer';
import Spinner from './shared/Spinner';
import StatusBadge from './shared/StatusBadge';
import VerifiedBadge from './shared/VerifiedBadge';

interface OrgReviewDrawerProps {
  /** Slug of the organization to review; empty keeps the drawer closed. */
  slug: string;
  /** The same org from the list page, if it's there: it carries who asked. */
  listed?: GroupResponse;
  submitting: boolean;
  onClose: () => void;
  onApprove: (org: GroupResponse) => void;
  onReject: (org: GroupResponse, reason: string) => void;
  onApproveName: (org: GroupResponse) => void;
  onRejectName: (org: GroupResponse) => void;
}

type LoadState =
  | { kind: 'loading' }
  | { kind: 'loaded'; org: GroupResponse }
  | { kind: 'not_found' }
  | { kind: 'error'; message: string };

const needsReview = (org: GroupResponse) =>
  org.status === 'pending' || !!org.pending_name;

// Reviews one organization request (or staged name change) from the right.
// Loads the org by slug so a shared ?review= link works from any page.
function OrgReviewDrawer({
  slug,
  listed,
  submitting,
  onClose,
  onApprove,
  onReject,
  onApproveName,
  onRejectName,
}: OrgReviewDrawerProps) {
  const { t } = useLanguage();
  const location = useLocation();
  const [state, setState] = useState<LoadState>({ kind: 'loading' });

  useEffect(() => {
    // Closing keeps the last content, so it doesn't blank while sliding out
    if (!slug) return;
    const controller = new AbortController();
    setState({ kind: 'loading' });
    const load = async () => {
      try {
        const response = await fetch(
          `${backendUrl}/groups/by-slug/organization/${encodeURIComponent(slug)}`,
          { credentials: 'include', signal: controller.signal },
        );
        if (response.status === 404) {
          setState({ kind: 'not_found' });
          return;
        }
        if (!response.ok) throw new Error(await readError(response));
        setState({ kind: 'loaded', org: await response.json() });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({
          kind: 'error',
          message: err instanceof Error ? err.message : 'An error occurred',
        });
      }
    };
    load();
    return () => controller.abort();
  }, [slug]);

  // The by-slug read doesn't resolve the requester; the moderation list does.
  const org =
    state.kind === 'loaded'
      ? {
          ...state.org,
          created_by_name: listed?.created_by_name ?? state.org.created_by_name,
          created_by_username:
            listed?.created_by_username ?? state.org.created_by_username,
          created_by_email:
            listed?.created_by_email ?? state.org.created_by_email,
        }
      : null;

  const renderBody = () => {
    if (state.kind === 'loading') return <Spinner size="inline" />;
    if (!org) {
      return (
        <div className="flex flex-col gap-lg">
          <p className="text-sm text-hot-gray-700">
            {state.kind === 'error' ? state.message : t('reviewOrgNotFound')}
          </p>
          <div>
            <Button appearance="outlined" onClick={onClose}>
              {t('close')}
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="flex flex-col gap-xl">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-lg font-semibold text-hot-gray-900 break-words">
              {org.name}
            </h2>
            {org.status !== 'approved' && <StatusBadge status={org.status} />}
            {org.pending_name && <StatusBadge status="pending_name" />}
            {org.is_verified && <VerifiedBadge />}
          </div>
          <Link
            to={orgPathFromManage(org.slug)}
            state={manageLinkState(location.search)}
            className="text-sm text-hot-red-600 hover:underline self-start"
          >
            {t('openOrganization')}
          </Link>
        </div>

        {!needsReview(org) ? (
          <div className="flex flex-col gap-lg">
            <p className="text-sm text-hot-gray-700">
              {t('reviewOrgNothingToReview')}
            </p>
            <div>
              <Button appearance="outlined" onClick={onClose}>
                {t('close')}
              </Button>
            </div>
          </div>
        ) : org.pending_name ? (
          <OrgNameChangeReviewForm
            org={org}
            submitting={submitting}
            onCancel={onClose}
            onApproveName={() => onApproveName(org)}
            onRejectName={() => onRejectName(org)}
          />
        ) : (
          <OrgReviewForm
            org={org}
            submitting={submitting}
            onCancel={onClose}
            onApprove={() => onApprove(org)}
            onReject={(reason) => onReject(org, reason)}
          />
        )}
      </div>
    );
  };

  return (
    <Drawer
      open={!!slug}
      label={t('reviewOrganization')}
      onWaHide={(e) => {
        // Selects and dropdowns inside also emit wa-hide; only the drawer's own
        // close (X, Esc, outside click) should close it.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {renderBody()}
    </Drawer>
  );
}

export default OrgReviewDrawer;
