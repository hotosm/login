import ConfirmDialog from '@/components/ConfirmDialog';
import OrgReviewDrawer from '@/components/OrgReviewDrawer';
import PanelHeader from '@/components/PanelHeader';
import Option from '@/components/forms/Option';
import Select from '@/components/forms/Select';
import ListEmptyState from '@/components/list/ListEmptyState';
import ListRow from '@/components/list/ListRow';
import ListToolbar from '@/components/list/ListToolbar';
import type { RowAction } from '@/components/list/RowActions';
import Button from '@/components/shared/Button';
import Pagination from '@/components/shared/Pagination';
import RelativeTime from '@/components/shared/RelativeTime';
import Spinner from '@/components/shared/Spinner';
import StatusBadge from '@/components/shared/StatusBadge';
import VerifiedBadge from '@/components/shared/VerifiedBadge';
import { useEffect, useState } from 'react';
import { Link, useHref, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useLanguage } from '../contexts/LanguageContext';
import { useListParams } from '../hooks/useListParams';
import {
  type OrgStatusFilter,
  type OrgVerifiedFilter,
  useManagedOrganizations,
} from '../hooks/useManagedOrganizations';
import { useRoles } from '../hooks/useRoles';
import type { GroupResponse } from '../types/groups';
import { manageLinkState, orgPathFromManage } from '../utils/manageLinks';

const STATUS_FILTERS: readonly OrgStatusFilter[] = [
  'all',
  'needs_review',
  'approved',
  'rejected',
];
const VERIFIED_FILTERS: readonly OrgVerifiedFilter[] = ['any', 'true', 'false'];

const PARAM_DEFAULTS = {
  q: '',
  status: 'all' as OrgStatusFilter,
  verified: 'any' as OrgVerifiedFilter,
  page: 1,
  review: '',
};
const PARAM_OPTIONS = {
  allowed: { status: STATUS_FILTERS, verified: VERIFIED_FILTERS },
  uiKeys: ['review' as const],
};

const needsReview = (org: GroupResponse) =>
  org.status === 'pending' || !!org.pending_name;

// Every organization for account managers/admins to moderate: search plus a
// status filter (with counts) and a verification filter, all kept in the URL.
// Requests are reviewed in a drawer (?review=<slug>).
function ManageOrganizationsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();
  const { isAdmin, isAccountManager, loading: rolesLoading } = useRoles();
  const canModerate = isAdmin || isAccountManager;
  const orgBasePath = useHref('/org');

  const {
    values: params,
    set,
    query,
    setQuery,
    searchNow,
    hasActiveFilters,
    clearFilters,
  } = useListParams(PARAM_DEFAULTS, PARAM_OPTIONS);

  // Verification only exists for approved orgs, so it doesn't apply to the
  // needs review and rejected filters. An old link that still combines them
  // reads as "Any" without rewriting the URL.
  const verificationApplies =
    params.status === 'all' || params.status === 'approved';
  const verified: OrgVerifiedFilter = verificationApplies
    ? params.verified
    : 'any';

  const {
    organizations,
    total,
    totalPages,
    counts,
    loading,
    loaded,
    error,
    unauthorized,
    approve,
    reject,
    approveName,
    rejectName,
    verify,
    unverify,
  } = useManagedOrganizations(canModerate, {
    search: params.q,
    status: params.status,
    verified,
    page: params.page,
  });

  const [submitting, setSubmitting] = useState(false);
  // Org whose verification is being added or removed, awaiting confirmation
  const [verifying, setVerifying] = useState<GroupResponse | null>(null);

  useEffect(() => {
    if (unauthorized) {
      navigate(`/?return_to=${encodeURIComponent(window.location.href)}`);
    }
  }, [unauthorized, navigate]);

  // The list load failure comes from the hook
  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const openReview = (slug: string) => set({ review: slug });
  const closeReview = () => {
    if (params.review) set({ review: '' });
  };

  // Every action reports through a toast; a finished review closes the drawer
  const runAction = async (
    action: () => Promise<void>,
    message: string,
  ): Promise<boolean> => {
    setSubmitting(true);
    try {
      await action();
      toast.success(message);
      return true;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'An error occurred');
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const runReview = async (action: () => Promise<void>, message: string) => {
    if (await runAction(action, message)) closeReview();
  };

  const confirmVerification = async () => {
    if (!verifying) return;
    const org = verifying;
    await runAction(
      () => (org.is_verified ? unverify(org.id) : verify(org.id)),
      org.is_verified ? t('orgUnverifiedToast') : t('orgVerifiedToast'),
    );
    setVerifying(null);
  };

  const copyLink = async (org: GroupResponse) => {
    try {
      await navigator.clipboard.writeText(
        `${window.location.origin}${orgBasePath}/${org.slug}`,
      );
      toast.success(t('copied'));
    } catch {
      toast.error(t('copyFailed'));
    }
  };

  // Org links carry the list's filters, so the org's breadcrumb can come back
  const linkState = manageLinkState(location.search);

  const rowActions = (org: GroupResponse): RowAction[] => {
    const actions: RowAction[] = [
      {
        label: t('openOrganization'),
        icon: 'building',
        href: orgPathFromManage(org.slug),
        state: linkState,
      },
      {
        label: t('editOrgDetails'),
        icon: 'pen',
        href: orgPathFromManage(org.slug, 'profile'),
        state: linkState,
      },
    ];
    if (org.is_verified) {
      actions.push({
        label: t('unverifyOrgBtn'),
        icon: 'circle-xmark',
        danger: true,
        onSelect: () => setVerifying(org),
      });
    } else if (org.status === 'approved') {
      actions.push({
        label: t('verifyOrgBtn'),
        icon: 'circle-check',
        onSelect: () => setVerifying(org),
      });
    }
    actions.push({
      label: t('copyLink'),
      icon: 'link',
      onSelect: () => copyLink(org),
    });
    return actions;
  };

  const statusLabels: Record<OrgStatusFilter, string> = {
    all: t('orgFilterAll'),
    needs_review: t('orgFilterNeedsReview'),
    approved: t('orgFilterApproved'),
    rejected: t('orgFilterRejected'),
  };

  // Full-page spinner only for the first load; later searches, filters and
  // page changes keep the current list on screen and just mark it busy.
  if (rolesLoading || (canModerate && !loaded)) {
    return <Spinner />;
  }

  if (!canModerate) {
    return (
      <div className="bg-white rounded-xl shadow-xl p-6">
        <PanelHeader sectionName={t('navOrgsToApprove')} />
        <p className="text-sm text-hot-gray-500 py-6 text-center">
          {t('orgsToApproveNoAccess')}{' '}
          <Link to="/profile" className="text-hot-red-600 hover:underline">
            {t('navProfile')}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="bg-white rounded-xl shadow-xl p-6 flex flex-col gap-lg">
        <PanelHeader sectionName={t('navOrgsToApprove')} />

        <ListToolbar
          query={query}
          onQueryChange={setQuery}
          onSearchNow={searchNow}
          searchLabel={t('searchOrganizationsLabel')}
          searchPlaceholder={t('searchOrganizationsPlaceholder')}
          count={total}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        >
          <Select
            className="w-48"
            label={t('orgStatusFilterLabel')}
            value={params.status}
            onValueChange={(value) => {
              const status = value as OrgStatusFilter;
              // One URL change: the verification filter resets along with it
              set(
                status === 'needs_review' || status === 'rejected'
                  ? { status, verified: 'any' }
                  : { status },
              );
            }}
          >
            {STATUS_FILTERS.map((status) => (
              <Option key={status} value={status}>
                {statusLabels[status]} ({counts[status]})
              </Option>
            ))}
          </Select>
          <Select
            className="w-48"
            label={t('verificationFilterLabel')}
            value={verified}
            disabled={!verificationApplies}
            onValueChange={(value) =>
              set({ verified: value as OrgVerifiedFilter })
            }
          >
            <Option value="any">{t('verificationFilterAny')}</Option>
            <Option value="true">{t('orgFilterVerified')}</Option>
            <Option value="false">{t('orgFilterNotVerified')}</Option>
          </Select>
        </ListToolbar>

        {organizations.length === 0 ? (
          <ListEmptyState
            filtered={hasActiveFilters}
            emptyMessage={t('noManagedOrganizations')}
            onClearFilters={clearFilters}
          />
        ) : (
          <div
            aria-busy={loading}
            className={`-mx-3 divide-y divide-hot-gray-200 transition-opacity ${loading ? 'opacity-60' : ''}`}
          >
            {organizations.map((org) => {
              const creator =
                org.created_by_name ||
                org.created_by_username ||
                org.created_by_email;
              return (
                <ListRow
                  key={org.id}
                  avatar={{ image: org.avatar_url, name: org.name }}
                  title={org.name}
                  href={orgPathFromManage(org.slug)}
                  hrefState={linkState}
                  badges={
                    <>
                      {org.status !== 'approved' && (
                        <StatusBadge status={org.status} />
                      )}
                      {org.pending_name && (
                        <StatusBadge status="pending_name" />
                      )}
                      {org.is_verified && <VerifiedBadge />}
                    </>
                  }
                  secondary={
                    <>
                      <span className="truncate">
                        {creator && `${creator} · `}
                        {org.contact_email && `${org.contact_email} · `}
                        <RelativeTime date={org.created_at} />
                      </span>
                      {org.pending_name && (
                        <span className="truncate">
                          {t('proposedName')}: {org.pending_name}
                        </span>
                      )}
                    </>
                  }
                  primaryAction={
                    needsReview(org) && (
                      <Button
                        appearance="outlined"
                        size="small"
                        type="button"
                        onClick={() => openReview(org.slug)}
                      >
                        {t('review')}
                      </Button>
                    )
                  }
                  actions={rowActions(org)}
                />
              );
            })}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center pt-2">
            <Pagination
              currentPage={params.page}
              totalPages={totalPages}
              onPageChange={(page) => set({ page })}
            />
          </div>
        )}
      </div>

      <OrgReviewDrawer
        slug={params.review}
        listed={organizations.find((org) => org.slug === params.review)}
        submitting={submitting}
        onClose={closeReview}
        onApprove={(org) => runReview(() => approve(org.id), t('orgApproved'))}
        onReject={(org, reason) =>
          runReview(
            () => reject(org.id, reason.trim() || undefined),
            t('orgRejected'),
          )
        }
        onApproveName={(org) =>
          runReview(() => approveName(org.id), t('orgNameApproved'))
        }
        onRejectName={(org) =>
          runReview(() => rejectName(org.id), t('orgNameRejected'))
        }
      />

      <ConfirmDialog
        open={verifying !== null}
        label={
          verifying?.is_verified
            ? t('unverifyOrgConfirmTitle')
            : t('verifyOrgConfirmTitle')
        }
        message={t(
          verifying?.is_verified
            ? 'unverifyOrgConfirmMessage'
            : 'verifyOrgConfirmMessage',
          { name: verifying?.name ?? '' },
        )}
        confirmText={
          verifying?.is_verified ? t('unverifyOrgBtn') : t('verifyOrgBtn')
        }
        danger={verifying?.is_verified}
        busy={submitting}
        onConfirm={confirmVerification}
        onCancel={() => setVerifying(null)}
      />
    </div>
  );
}

export default ManageOrganizationsPage;
