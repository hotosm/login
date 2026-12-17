import ConfirmDialog from '@/components/ConfirmDialog';
import PanelHeader from '@/components/PanelHeader';
import Input from '@/components/forms/Input';
import Button from '@/components/shared/Button';
import Pagination from '@/components/shared/Pagination';
import Spinner from '@/components/shared/Spinner';
import { type FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useLanguage } from '../contexts/LanguageContext';
import { useRoles } from '../hooks/useRoles';
import {
  VerifiedUsersRequestError,
  useVerifiedUsers,
} from '../hooks/useVerifiedUsers';
import type { VerifiedUser } from '../types/verifiedUsers';

// HOT accounts verified by account managers/admins: add one by email, search
// the list and remove a verification. Same access rules as OrgsToApprovePage.
function VerifiedUsersPage() {
  const navigate = useNavigate();
  const { t, currentLanguage } = useLanguage();
  const { isAdmin, isAccountManager, loading: rolesLoading } = useRoles();
  const canManage = isAdmin || isAccountManager;

  const {
    users,
    totalPages,
    page,
    setPage,
    query,
    setQuery,
    searchNow,
    debouncedQuery,
    loading,
    error,
    unauthorized,
    refresh,
    add,
    remove,
  } = useVerifiedUsers(canManage);

  const [showForm, setShowForm] = useState(false);
  const [email, setEmail] = useState('');
  const [adding, setAdding] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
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

  const formatDate = (value: string) =>
    new Intl.DateTimeFormat(currentLanguage, { dateStyle: 'medium' }).format(
      new Date(value),
    );

  const addErrorMessage = (err: unknown) => {
    if (err instanceof VerifiedUsersRequestError) {
      if (err.status === 404) return t('verifiedUserNotFound');
      if (err.status === 409) return t('verifiedUserAlreadyVerified');
    }
    return err instanceof Error ? err.message : 'An error occurred';
  };

  const handleAdd = async (e: FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!value) return;
    setAdding(true);
    setAddError(null);
    try {
      await add(value);
      setEmail('');
      setShowForm(false);
      toast.success(t('verifiedUserAdded'));
      await refresh();
    } catch (err) {
      setAddError(addErrorMessage(err));
    } finally {
      setAdding(false);
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setEmail('');
    setAddError(null);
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

  const searchTerm = debouncedQuery.trim();

  // Full-page spinner only for the first load; later searches and page changes
  // keep the current list on screen and just mark it busy.
  if (
    rolesLoading ||
    (canManage && loading && users.length === 0 && !searchTerm)
  ) {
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
          buttonOnPress={() => setShowForm(true)}
          hideButton={showForm}
        />

        {showForm && (
          <div className="mb-xl">
            <h2 className="text-lg mb-sx">{t('verifyUserTitle')}</h2>
            <p className="text-sm mb-lg">{t('verifyUserIntro')}</p>
            <form onSubmit={handleAdd} className="flex flex-col gap-2">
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
        )}

        <Input
          type="search"
          label={t('searchVerifiedUsersLabel')}
          placeholder={t('searchVerifiedUsersPlaceholder')}
          withClear
          value={query}
          onValueChange={setQuery}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              searchNow();
            }
          }}
        />

        {users.length === 0 ? (
          <p className="text-sm text-hot-gray-500 py-6 text-center">
            {searchTerm
              ? t('noVerifiedUsersSearch', { query: searchTerm })
              : t('noVerifiedUsers')}
          </p>
        ) : (
          <div
            aria-busy={loading}
            className={`divide-y divide-hot-gray-200 transition-opacity ${loading ? 'opacity-60' : ''}`}
          >
            {users.map((user) => (
              <div
                key={user.hanko_user_id}
                className="flex items-center justify-between py-3 gap-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-hot-gray-900 truncate">
                    {user.name || user.email || user.hanko_user_id}
                  </p>
                  {user.name && user.email && (
                    <p className="text-xs text-hot-gray-500 truncate">
                      {user.email}
                    </p>
                  )}
                  <p className="text-xs text-hot-gray-500 truncate">
                    {t('verifiedByLabel')}: {user.verified_by_name || '—'} ·{' '}
                    {t('verifiedOnLabel')}: {formatDate(user.verified_at)}
                  </p>
                </div>
                <Button
                  appearance="outlined"
                  variant="danger"
                  type="button"
                  onClick={() => setRemoving(user)}
                >
                  {t('removeVerifiedUserBtn')}
                </Button>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center pt-2">
            <Pagination
              currentPage={page}
              totalPages={totalPages}
              onPageChange={setPage}
            />
          </div>
        )}
      </div>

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
