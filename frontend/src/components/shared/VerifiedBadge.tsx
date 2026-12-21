import { useLanguage } from '../../contexts/LanguageContext';
import Icon from './Icon';

// Marks an organization verified by HOT. Same look as Portal's VerifiedBadge.
function VerifiedBadge() {
  const { t } = useLanguage();

  return (
    <span className="inline-flex items-center gap-2xs font-sans font-normal text-xs leading-[1.6] whitespace-nowrap text-[var(--hot-color-success-700)]">
      <Icon
        library="bootstrap"
        name="patch-check-fill"
        label=""
        className="text-base"
      />
      {t('verified')}
    </span>
  );
}

export default VerifiedBadge;
