import ConfirmDialog from '@/components/ConfirmDialog';
import PanelHeader from '@/components/PanelHeader';
import Input from '@/components/forms/Input';
import ListEmptyState from '@/components/list/ListEmptyState';
import ListRow from '@/components/list/ListRow';
import ListToolbar from '@/components/list/ListToolbar';
import type { RowAction } from '@/components/list/RowActions';
import Button from '@/components/shared/Button';
import Pagination from '@/components/shared/Pagination';
import RelativeTime from '@/components/shared/RelativeTime';
import Spinner from '@/components/shared/Spinner';
import { type FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useLanguage } from '../contexts/LanguageContext';
import { useListParams } from '../hooks/useListParams';
import { useRoles } from '../hooks/useRoles';
import { useMemberLookup } from '../hooks/useTeams';
import {
  VerifiedUsersRequestError,
  useVerifiedUsers,
} from '../hooks/useVerifiedUsers';
import type { VerifiedUser } from '../types/verifiedUsers';
import { portalUrl } from '../utils/portal';

const PARAM_DEFAULTS = { q: '', page: 1, add: '' };
const PARAM_OPTIONS = { allowed: { add: ['', '1'] }, uiKeys: ['add' as const] };

// HOT accounts verified by account managers/admins: add one by email, search
// the list and remove a verification. Same access rules as
// ManageOrganizationsPage. Search, page and the open form live in the URL.
function VerifiedUsersPage() {
  const navigate = useNavigate();
  const { t, currentLanguage } = useLanguage();
  const { isAdmin, isAccountManager, loading: rolesLoading } = useRoles();
  const canManage = isAdmin || isAccountManager;

  const {
    values: params,
    set,
    query,
    setQuery,
    searchNow,
    hasActiveFilters,
    clearFilters,
  } = useListParams(PARAM_DEFAULTS, PARAM_OPTIONS);
  const showForm = params.add === '1';

  const {
    users,
    total,
    totalPages,
    loading,
    loaded,
    error,
    unauthorized,
    refresh,
    add,
    remove,
  } = useVerifiedUsers(canManage, { search: params.q, page: params.page });
  const lookupMember = useMemberLookup();

  const [email, setEmail] = useState('');
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  // Account found by the lookup, waiting for the manager to confirm
  const [confirming, setConfirming] = useState<{
    email: string;
    name: string;
  } | null>(null);
  const [removing, setRemoving] = useState<VerifiedUser | null>(null);
  const [removeBusy, setRemoveBusy] = useState(false);

  useEffect(() => {
    if (unauthorized) {
      navigate(`/?return_to=${encodeURIComponent(window.location.href)}`);
    }
  }, [unauthorized, navigate]);

  // The list load failure comes from the hook
  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  const addErrorMessage = (err: unknown) => {
    if (err instanceof VerifiedUsersRequestError) {
      if (err.status === 404) return t('verifiedUserNotFound');
      if (err.status === 409) return t('verifiedUserAlreadyVerified');
    }
    return err instanceof Error ? err.message : 'An error occurred';
  };

  // Looks the email up first, so the manager confirms who they're verifying
  const handleLookup = async (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    setAdding(true);
    setAddError(null);
    try {
      const account = await lookupMember(value);
      if (!account) {
        setAddError('An error occurred');
        return;
      }
      if (!account.exists) {
        setAddError(t('verifiedUserNotFound'));
        return;
      }
      setConfirming({ email: value, name: account.name || value });
    } catch (err) {
      setAddError(addErrorMessage(err));
    } finally {
      setAdding(false);
    }
  };

  const handleAdd = async () => {
    if (!confirming) return;
    setAdding(true);
    try {
      await add(confirming.email);
      closeForm();
      toast.success(t('verifiedUserAdded'));
      await refresh();
    } catch (err) {
      setAddError(addErrorMessage(err));
    } finally {
      setConfirming(null);
      setAdding(false);
    }
  };

  const closeForm = () => {
    set({ add: '' });
    setEmail('');
    setAddError(null);
  };

  const rowActions = (user: VerifiedUser): RowAction[] => {
    const actions: RowAction[] = [];
    if (user.public_slug) {
      actions.push({
        label: t('viewOrgPublicProfile'),
        icon: 'arrow-up-right-from-square',
        externalHref: portalUrl(`people/${user.public_slug}`, currentLanguage),
      });
    }
    actions.push({
      label: t('removeVerifiedUserBtn'),
      icon: 'circle-xmark',
      danger: true,
      onSelect: () => setRemoving(user),
    });
    return actions;
  };

  const handleRemove = async () => {
    if (!removing) return;
    setRemoveBusy(true);
    try {
      await remove(removing.hanko_user_id);
      toast.success(t('verifiedUserRemoved'));
      setRemoving(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setRemoveBusy(false);
    }
  };

  // Full-page spinner only for the first load; later searches and page changes
  // keep the current list on screen and just mark it busy.
  if (rolesLoading || (canManage && !loaded)) {
    return <Spinner />;
  }

  if (!canManage) {
    return (
      <div className="bg-white rounded-xl shadow-xl p-6">
        <PanelHeader sectionName={t('verifiedUsers')} />
        <p className="text-sm text-hot-gray-500 py-6 text-center">
          {t('verifiedUsersNoAccess')}{' '}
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
        <PanelHeader
          sectionName={t('verifiedUsers')}
          buttonText={t('verifyUserBtn')}
          buttonOnPress={() => set({ add: '1' })}
          hideButton={showForm}
        />

        {showForm && (
          <div className="border-b pb-xl mb-xl motion-safe:animate-slide-down">
            <div className="bg-hot-gray-25 rounded-lg p-lg">
              <h2 className="text-lg mb-sx">{t('verifyUserTitle')}</h2>
              <p className="text-sm mb-lg">{t('verifyUserIntro')}</p>
              <form onSubmit={handleLookup} className="flex flex-col gap-2">
                <Input
                  type="email"
                  required
                  label={t('addVerifiedUserLabel')}
                  value={email}
                  onValueChange={(value) => {
                    setEmail(value);
                    setAddError(null);
                  }}
                />
                {addError && (
                  <p className="text-sm text-hot-red-600" role="alert">
                    {addError}
                  </p>
                )}
                <div className="flex justify-end gap-2">
                  <Button appearance="plain" onClick={closeForm}>
                    {t('cancel')}
                  </Button>
                  <Button appearance="accent" type="submit" loading={adding}>
                    {t('addVerifiedUserBtn')}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

        <ListToolbar
          query={query}
          onQueryChange={setQuery}
          onSearchNow={searchNow}
          searchLabel={t('searchVerifiedUsersLabel')}
          searchPlaceholder={t('searchVerifiedUsersPlaceholder')}
          count={total}
          hasActiveFilters={hasActiveFilters}
          onClearFilters={clearFilters}
        />

        {users.length === 0 ? (
          <ListEmptyState
            filtered={hasActiveFilters}
            emptyMessage={t('noVerifiedUsers')}
            onClearFilters={clearFilters}
          />
        ) : (
          <div
            aria-busy={loading}
            className={`-mx-3 divide-y divide-hot-gray-200 transition-opacity ${loading ? 'opacity-60' : ''}`}
          >
            {users.map((user) => {
              const title = user.name || user.email || user.hanko_user_id;
              return (
                <ListRow
                  key={user.hanko_user_id}
                  avatar={{ image: user.picture_url, name: title }}
                  title={title}
                  secondary={
                    <>
                      {user.name && user.email && (
                        <span className="truncate">{user.email}</span>
                      )}
                      <span className="truncate">
                        {t('verifiedByLabel')} {user.verified_by_name || '—'} ·{' '}
                        <RelativeTime date={user.verified_at} />
                      </span>
                    </>
                  }
                  actions={rowActions(user)}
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

      <ConfirmDialog
        open={confirming !== null}
        label={t('verifyUserConfirmTitle')}
        message={t('verifyUserConfirmMessage', {
          name: confirming?.name || '',
        })}
        confirmText={t('verifyUserBtn')}
        busy={adding}
        onConfirm={handleAdd}
        onCancel={() => setConfirming(null)}
      />

      <ConfirmDialog
        open={removing !== null}
        label={t('removeVerifiedUserConfirmTitle')}
        message={t('removeVerifiedUserConfirmMessage', {
          name: removing?.name || removing?.email || '',
        })}
        confirmText={t('removeVerifiedUserBtn')}
        danger
        busy={removeBusy}
        onConfirm={handleRemove}
        onCancel={() => setRemoving(null)}
      />
    </div>
  );
}

export default VerifiedUsersPage;
