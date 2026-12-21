import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import Button from '../shared/Button';
import Dropdown from '../shared/Dropdown';
import DropdownItem from '../shared/DropdownItem';
import Icon from '../shared/Icon';

export interface RowAction {
  label: string;
  /** Font Awesome icon name. */
  icon?: string;
  /** Runs on select; ignored when `externalHref` or `href` is set. */
  onSelect?: () => void;
  /** External URL to open in a new tab on select; wins over `href`. */
  externalHref?: string;
  /** In-app path to go to on select. */
  href?: string;
  /** Router state passed along with `href`. */
  state?: unknown;
  danger?: boolean;
}

// The "⋯" menu at the end of a list row.
function RowActions({ actions }: { actions: RowAction[] }) {
  const { t } = useLanguage();
  const navigate = useNavigate();

  if (actions.length === 0) return null;

  return (
    <Dropdown
      placement="bottom-end"
      onSelect={(e) => {
        const { value } = e.detail.item as HTMLElement & { value?: string };
        const action = actions[Number(value)];
        if (!action) return;
        if (action.externalHref)
          window.open(action.externalHref, '_blank', 'noopener,noreferrer');
        else if (action.href) navigate(action.href, { state: action.state });
        else action.onSelect?.();
      }}
    >
      <Button slot="trigger" appearance="plain" size="small">
        <Icon name="ellipsis" label={t('moreActions')} />
      </Button>
      {actions.map((action, index) => (
        <DropdownItem
          key={action.label}
          value={String(index)}
          variant={action.danger ? 'danger' : 'default'}
        >
          {action.icon && <Icon slot="icon" name={action.icon} label="" />}
          {action.label}
        </DropdownItem>
      ))}
    </Dropdown>
  );
}

export default RowActions;
