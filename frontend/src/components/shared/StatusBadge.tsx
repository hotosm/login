import WaBadge from '@awesome.me/webawesome/dist/react/badge/index.js';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  type BadgeVariant as Variant,
  badgePalettes as palettes,
} from './badgePalettes';

const variants: Record<string, Variant> = {
  pending: 'warning',
  approved: 'success',
  active: 'success',
  rejected: 'danger',
  pending_name: 'warning',
};

// Colored pill reflecting a group's approval status
// (pending / approved / active / rejected), or a staged name change (pending_name).
function StatusBadge({ status }: { status: string }) {
  const { t } = useLanguage();

  const labels: Record<string, string> = {
    pending: t('statusPending'),
    approved: t('statusApproved'),
    active: t('statusActive'),
    rejected: t('statusRejected'),
    pending_name: t('statusPendingNameApproval'),
  };

  const variant = variants[status] ?? 'neutral';

  return (
    <WaBadge variant={variant} appearance="filled" style={palettes[variant]}>
      {labels[status] || status}
    </WaBadge>
  );
}

export default StatusBadge;
