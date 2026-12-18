import { useLanguage } from '../../contexts/LanguageContext';
import Badge from './Badge';
import Icon from './Icon';
import { badgePalettes } from './badgePalettes';

// Marks an organization verified by HOT. Same colors as StatusBadge's success.
function VerifiedBadge() {
  const { t } = useLanguage();

  return (
    <Badge variant="success" appearance="filled" style={badgePalettes.success}>
      <Icon name="circle-check" label={t('verified')} className="mr-1" />
      {t('verified')}
    </Badge>
  );
}

export default VerifiedBadge;
