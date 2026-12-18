import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../shared/Button';

interface ListEmptyStateProps {
  /** True when the list is empty because of the search or filters. */
  filtered: boolean;
  /** Shown when there is nothing at all. */
  emptyMessage: string;
  onClearFilters: () => void;
}

// "Nothing here yet" vs "nothing matches", the latter with a way out.
function ListEmptyState({
  filtered,
  emptyMessage,
  onClearFilters,
}: ListEmptyStateProps) {
  const { t } = useLanguage();

  if (!filtered) {
    return (
      <p className="text-sm text-hot-gray-500 py-6 text-center">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2 py-6 text-center">
      <p className="text-sm text-hot-gray-500">{t('noFilterResults')}</p>
      <Button appearance="outlined" size="small" onClick={onClearFilters}>
        {t('clearFilters')}
      </Button>
    </div>
  );
}

export default ListEmptyState;
